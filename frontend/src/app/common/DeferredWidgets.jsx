"use client";

// Lazy load from a client file: next/dynamic in a server component does not split client code
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { ssr: false });
const ChatbotWidget = dynamic(() => import("../components/chatbot/ChatbotWidget"), { ssr: false });
const LazyToast = dynamic(() => import("./LazyToast"), { ssr: false });

const EVENTS = ["pointerdown", "keydown", "touchstart", "scroll"];

// true after the first interaction, or when the browser is idle after page load
function useWhenIdle() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId;
    let timerId;
    const go = () => setReady(true);
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(go, { timeout: 2000 });
      else timerId = window.setTimeout(go, 1500);
    };

    EVENTS.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      EVENTS.forEach((e) => window.removeEventListener(e, go));
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return ready;
}

export function DeferredPopup() {
  const ready = useWhenIdle();
  const [seen, setSeen] = useState(true);

  // The popup shows once per session, so do not download it again after that
  useEffect(() => {
    try {
      setSeen(Boolean(sessionStorage.getItem("offerPopupSeen")));
    } catch {
      setSeen(false);
    }
  }, []);

  return ready && !seen ? <ContactUsPopUp /> : null;
}

export function DeferredChatbot(props) {
  return useWhenIdle() ? <ChatbotWidget {...props} /> : null;
}

export function DeferredToast() {
  return useWhenIdle() ? <LazyToast /> : null;
}
