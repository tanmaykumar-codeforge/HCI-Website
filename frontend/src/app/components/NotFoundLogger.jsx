// // // "use client";
// // // import { useEffect } from "react";
// // // import { usePathname } from "next/navigation";

// // // // Same base URL logic as utils/api.js (dev URL locally, live URL in production).
// // // const API_BASE = String(
// // //     (process.env.NODE_ENV === "development"
// // //         ? process.env.NEXT_PUBLIC_API_DEV_URL
// // //         : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
// // // ).replace(/\/+$/, "");

// // // // Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
// // // let lastSent = { url: "", at: 0 };

// // // /**
// // //  * Renders nothing. Reports the current URL to the CMS 404 Log
// // //  * every time the website's "Page Not Found" page is shown.
// // //  */
// // // export default function NotFoundLogger() {
// // //     const pathname = usePathname();

// // //     useEffect(() => {
// // //         if (!API_BASE || typeof window === "undefined") return;

// // //         const url = `${window.location.pathname}${window.location.search}`;
// // //         const now = Date.now();
// // //         if (lastSent.url === url && now - lastSent.at < 3000) return;
// // //         lastSent = { url, at: now };

// // //         try {
// // //             fetch(`${API_BASE}/not-found-log`, {
// // //                 method: "POST",
// // //                 headers: { "Content-Type": "application/json" },
// // //                 body: JSON.stringify({ url, referrer: document.referrer || "" }),
// // //                 keepalive: true,
// // //             }).catch(() => {});
// // //         } catch {
// // //             // Logging must never break the 404 page.
// // //         }
// // //     }, [pathname]);

// // //     return null;
// // // }




// // "use client";
// // import { useEffect } from "react";
// // import { usePathname } from "next/navigation";

// // // Same base URL logic as utils/api.js (dev URL locally, live URL in production).
// // const API_BASE = String(
// //     (process.env.NODE_ENV === "development"
// //         ? process.env.NEXT_PUBLIC_API_DEV_URL
// //         : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
// // ).replace(/\/+$/, "");

// // // Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
// // let lastSent = { url: "", at: 0 };

// // /**
// //  * Renders nothing. Reports the current URL to the CMS 404 Log
// //  * every time the website's "Page Not Found" page is shown.
// //  */
// // export default function NotFoundLogger() {
// //     const pathname = usePathname();

// //     useEffect(() => {
// //         if (!API_BASE || typeof window === "undefined") return;
// //         // "/404" is the CMS "View Page" preview, not a broken link
// //         if (window.location.pathname === "/404") return;

// //         const url = `${window.location.pathname}${window.location.search}`;
// //         const now = Date.now();
// //         if (lastSent.url === url && now - lastSent.at < 3000) return;
// //         lastSent = { url, at: now };

// //         try {
// //             fetch(`${API_BASE}/not-found-log`, {
// //                 method: "POST",
// //                 headers: { "Content-Type": "application/json" },
// //                 body: JSON.stringify({ url, referrer: document.referrer || "" }),
// //                 keepalive: true,
// //             }).catch(() => {});
// //         } catch {
// //             // Logging must never break the 404 page.
// //         }
// //     }, [pathname]);

// //     return null;
// // }




// "use client";
// import { useEffect } from "react";
// import { usePathname } from "next/navigation";

// // Same base URL logic as utils/api.js (dev URL locally, live URL in production).
// const API_BASE = String(
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
// ).replace(/\/+$/, "");

// // Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
// let lastSent = { url: "", at: 0 };

// /**
//  * Renders nothing. Reports the current URL to the CMS 404 Log
//  * every time the website's "Page Not Found" page is shown.
//  */
// export default function NotFoundLogger() {
//     const pathname = usePathname();

//     useEffect(() => {
//         if (!API_BASE || typeof window === "undefined") return;
//         // "/404" is the CMS "View Page" preview, not a broken link
//         if (window.location.pathname === "/404") return;

//         const url = `${window.location.pathname}${window.location.search}`;
//         const now = Date.now();
//         if (lastSent.url === url && now - lastSent.at < 3000) return;
//         lastSent = { url, at: now };

//         try {
//             fetch(`${API_BASE}/not-found-log`, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ url, referrer: document.referrer || "" }),
//                 keepalive: true,
//             }).catch(() => {});
//         } catch {
//             // Logging must never break the 404 page.
//         }
//     }, [pathname]);

//     // Show the title / description saved for this particular URL (robots stays noindex).
//     useEffect(() => {
//         if (!API_BASE) return undefined;
//         const path = `${window.location.pathname}${window.location.search}`;
//         if (window.location.pathname === "/404") return undefined;
//         const controller = new AbortController();

//         fetch(`${API_BASE}/seo-tag/route?path=${encodeURIComponent(path)}`, { signal: controller.signal })
//             .then((res) => (res.ok ? res.json() : null))
//             .then((seo) => {
//                 if (!seo) return;
//                 if (seo.meta_title) document.title = seo.meta_title;
//                 if (seo.meta_description) {
//                     document.querySelector('meta[name="description"]')?.setAttribute("content", seo.meta_description);
//                 }
//             })
//             .catch(() => {});

//         return () => controller.abort();
//     }, [pathname]);

//     return null;
// }




// // "use client";
// // import { useEffect } from "react";
// // import { usePathname } from "next/navigation";

// // // Same base URL logic as utils/api.js (dev URL locally, live URL in production).
// // const API_BASE = String(
// //     (process.env.NODE_ENV === "development"
// //         ? process.env.NEXT_PUBLIC_API_DEV_URL
// //         : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
// // ).replace(/\/+$/, "");

// // // Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
// // let lastSent = { url: "", at: 0 };

// // /**
// //  * Renders nothing. Reports the current URL to the CMS 404 Log
// //  * every time the website's "Page Not Found" page is shown.
// //  */
// // export default function NotFoundLogger() {
// //     const pathname = usePathname();

// //     useEffect(() => {
// //         if (!API_BASE || typeof window === "undefined") return;

// //         const url = `${window.location.pathname}${window.location.search}`;
// //         const now = Date.now();
// //         if (lastSent.url === url && now - lastSent.at < 3000) return;
// //         lastSent = { url, at: now };

// //         try {
// //             fetch(`${API_BASE}/not-found-log`, {
// //                 method: "POST",
// //                 headers: { "Content-Type": "application/json" },
// //                 body: JSON.stringify({ url, referrer: document.referrer || "" }),
// //                 keepalive: true,
// //             }).catch(() => {});
// //         } catch {
// //             // Logging must never break the 404 page.
// //         }
// //     }, [pathname]);

// //     return null;
// // }




// "use client";
// import { useEffect } from "react";
// import { usePathname } from "next/navigation";

// // Same base URL logic as utils/api.js (dev URL locally, live URL in production).
// const API_BASE = String(
//     (process.env.NODE_ENV === "development"
//         ? process.env.NEXT_PUBLIC_API_DEV_URL
//         : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
// ).replace(/\/+$/, "");

// // Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
// let lastSent = { url: "", at: 0 };

// /**
//  * Renders nothing. Reports the current URL to the CMS 404 Log
//  * every time the website's "Page Not Found" page is shown.
//  */
// export default function NotFoundLogger() {
//     const pathname = usePathname();

//     useEffect(() => {
//         if (!API_BASE || typeof window === "undefined") return;
//         // "/404" is the CMS "View Page" preview, not a broken link
//         if (window.location.pathname === "/404") return;

//         const url = `${window.location.pathname}${window.location.search}`;
//         const now = Date.now();
//         if (lastSent.url === url && now - lastSent.at < 3000) return;
//         lastSent = { url, at: now };

//         try {
//             fetch(`${API_BASE}/not-found-log`, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ url, referrer: document.referrer || "" }),
//                 keepalive: true,
//             }).catch(() => {});
//         } catch {
//             // Logging must never break the 404 page.
//         }
//     }, [pathname]);

//     return null;
// }




"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import { NOT_FOUND_ROUTE, NOT_FOUND_SEO_DEFAULTS } from "@/utils/notFoundPage";

// Same base URL logic as utils/api.js (dev URL locally, live URL in production).
const API_BASE = String(
    (process.env.NODE_ENV === "development"
        ? process.env.NEXT_PUBLIC_API_DEV_URL
        : process.env.NEXT_PUBLIC_API_BASE_URL) || ""
).replace(/\/+$/, "");

// Stops React dev Strict Mode (effects run twice) from counting one visit as two hits.
let lastSent = { url: "", at: 0 };

/**
 * Writes the 404 SEO into <head> and returns an undo function.
 * `own` = record saved for this URL (Manage SEO in the 404 Log), `seo` = the one to show.
 */
function applySeo(own, seo) {
    const undo = [];

    // edits Next.js' own tags instead of removing them; creates a tag only if it is missing
    const set = (selector, tag, keys, attr, value) => {
        let nodes = [...document.head.querySelectorAll(selector)];
        if (!nodes.length) {
            if (!value) return;
            const node = document.createElement(tag);
            Object.entries(keys).forEach(([k, v]) => node.setAttribute(k, v));
            document.head.appendChild(node);
            undo.push(() => node.remove());
            nodes = [node];
        }
        nodes.forEach((node) => {
            const previous = node.getAttribute(attr);
            if (value) node.setAttribute(attr, value);
            else node.removeAttribute(attr);
            undo.push(() => {
                // leave it alone if the next page has already written its own value
                if (node.getAttribute(attr) !== (value || null)) return;
                if (previous === null) node.removeAttribute(attr);
                else node.setAttribute(attr, previous);
            });
        });
    };
    const meta = (key, name, value) =>
        set(`meta[${key}="${name}"]`, "meta", { [key]: name }, "content", value);

    const title = seo.meta_title || NOT_FOUND_SEO_DEFAULTS.meta_title;
    const description = seo.meta_description || NOT_FOUND_SEO_DEFAULTS.meta_description;
    // only a canonical saved for this exact URL, never the home page's
    const canonical = own?.canonical_url ? getCanonicalUrl({ canonicalUrl: own.canonical_url }) : "";
    const image = seo.og_image || "/images/new_hc_logo.png";
    // a 404 is never indexable; follow / nofollow comes from the saved record
    const robots = `noindex, ${getRobotsDirectives(seo).follow ? "follow" : "nofollow"}`;

    const previousTitle = document.title;
    document.title = title;
    const writtenTitle = document.title;
    undo.push(() => { if (document.title === writtenTitle) document.title = previousTitle; });

    meta("name", "description", description);
    meta("name", "keywords", seo.keywords || "");
    meta("name", "robots", robots);
    meta("name", "googlebot", robots);
    set('link[rel="canonical"]', "link", { rel: "canonical" }, "href", canonical);
    meta("property", "og:title", seo.og_title || title);
    meta("property", "og:description", seo.og_description || description);
    meta("property", "og:image", new URL(image, window.location.origin).href);
    meta("property", "og:url", canonical);
    meta("name", "twitter:title", seo.og_title || title);
    meta("name", "twitter:description", seo.og_description || description);
    meta("name", "twitter:image", new URL(image, window.location.origin).href);

    if (own?.custom_schema) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = typeof own.custom_schema === "string" ? own.custom_schema : JSON.stringify(own.custom_schema);
        document.head.appendChild(script);
        undo.push(() => script.remove());
    }

    return () => undo.reverse().forEach((fn) => fn());
}

/**
 * Renders nothing. Reports the current URL to the CMS 404 Log
 * every time the website's "Page Not Found" page is shown.
 */
export default function NotFoundLogger() {
    const pathname = usePathname();

    useEffect(() => {
        if (!API_BASE || typeof window === "undefined") return;
        // "/404" is the CMS "View Page" preview, not a broken link
        if (window.location.pathname === "/404") return;

        const url = `${window.location.pathname}${window.location.search}`;
        const now = Date.now();
        if (lastSent.url === url && now - lastSent.at < 3000) return;
        lastSent = { url, at: now };

        try {
            fetch(`${API_BASE}/not-found-log`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url, referrer: document.referrer || "" }),
                keepalive: true,
            }).catch(() => {});
        } catch {
            // Logging must never break the 404 page.
        }
    }, [pathname]);

    // Show the title / description saved for this particular URL (robots stays noindex).
    useEffect(() => {
        if (!API_BASE) return undefined;
        const path = `${window.location.pathname}${window.location.search}`;
        if (window.location.pathname === "/404") return undefined;
        const controller = new AbortController();
        let restore = null;

        const getSeo = (route) =>
            fetch(`${API_BASE}/seo-tag/route?path=${encodeURIComponent(route)}`, { signal: controller.signal, cache: "no-store" })
                .then((res) => (res.ok ? res.json() : null))
                .catch(() => null);

        (async () => {
            const own = await getSeo(path);
            const seo = own || (await getSeo(NOT_FOUND_ROUTE)) || NOT_FOUND_SEO_DEFAULTS;
            if (!controller.signal.aborted) restore = applySeo(own, seo);
        })();

        return () => {
            controller.abort();
            restore?.();
        };
    }, [pathname]);

    return null;
}