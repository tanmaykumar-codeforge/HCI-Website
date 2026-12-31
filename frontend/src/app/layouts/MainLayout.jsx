// // // // // import dynamic from "next/dynamic";
// // // // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // // // import HeaderServer from "./HeaderServer";
// // // // // import FooterServer from "./FooterServer";
// // // // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // // // //   ssr: false, 
// // // // // });

// // // // // const MainLayout = ({ children }) => {
// // // // //   return (
// // // // //     <>
// // // // //       <style dangerouslySetInnerHTML={{ __html: `
// // // // //         .global-floating-widget {
// // // // //           position: fixed;
// // // // //           right: 20px; /* Slightly more inset for standard look */
// // // // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // // // //           z-index: 9999;
// // // // //           display: flex;
// // // // //           flex-direction: column;
// // // // //           gap: 15px;
// // // // //         }
        
// // // // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // // // //         .widget-btn {
// // // // //           width: 54px; height: 54px; border-radius: 50%;
// // // // //           display: flex; align-items: center; justify-content: center;
// // // // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // // // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // // // //         }
        
// // // // //         .widget-btn:hover { 
// // // // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // // // //           color: white; 
// // // // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // // // //         }
        
// // // // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // // // //         .widget-btn.whatsapp { background: #25D366; }
        
// // // // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // // // //         @media (max-width: 768px) {
// // // // //           .global-floating-widget {
// // // // //             right: 15px;
// // // // //             bottom: 85px; 
// // // // //             gap: 12px;
// // // // //           }
// // // // //           .widget-btn {
// // // // //             width: 48px; height: 48px; 
// // // // //           }
// // // // //           /* Auto-scales the React Icons down slightly for mobile */
// // // // //           .widget-btn svg {
// // // // //             width: 24px !important;
// // // // //             height: 24px !important;
// // // // //           }
// // // // //         }
// // // // //       `}} />

// // // // //       <HeaderServer />
      
// // // // //       <main>{children}</main>

// // // // //       {/* Global Floating Icons - Restored Original WA Number */}
// // // // //       <div className="global-floating-widget">
// // // // //         <a href="tel:+917070701373" className="widget-btn call" aria-label="Call Us">
// // // // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // // // //           <FaPhoneAlt size={24} />
// // // // //         </a>
// // // // //         <a href="https://wa.me/919560277787" target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // // // //           <FaWhatsapp size={28} />
// // // // //         </a>
// // // // //       </div>

// // // // //       <ContactUsPopUp />
// // // // //       <MobileBottomBarServer />
// // // // //       <FooterServer />
// // // // //     </>
// // // // //   );
// // // // // };

// // // // // export default MainLayout;




// // // // import dynamic from "next/dynamic";
// // // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // // import HeaderServer from "./HeaderServer";
// // // // import FooterServer from "./FooterServer";
// // // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // // //   ssr: false, 
// // // // });

// // // // // Website chatbot (loaded after the page, never blocks rendering). Set NEXT_PUBLIC_CHATBOT_ENABLED=false to switch it off.
// // // // const ChatbotWidget = dynamic(() => import("../components/chatbot/ChatbotWidget"), {
// // // //   ssr: false,
// // // // });
// // // // const chatbotEnabled = process.env.NEXT_PUBLIC_CHATBOT_ENABLED !== "false";

// // // // const MainLayout = ({ children }) => {
// // // //   return (
// // // //     <>
// // // //       <style dangerouslySetInnerHTML={{ __html: `
// // // //         .global-floating-widget {
// // // //           position: fixed;
// // // //           right: 20px; /* Slightly more inset for standard look */
// // // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // // //           z-index: 9999;
// // // //           display: flex;
// // // //           flex-direction: column;
// // // //           gap: 15px;
// // // //         }
        
// // // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // // //         .widget-btn {
// // // //           width: 54px; height: 54px; border-radius: 50%;
// // // //           display: flex; align-items: center; justify-content: center;
// // // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // // //         }
        
// // // //         .widget-btn:hover { 
// // // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // // //           color: white; 
// // // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // // //         }
        
// // // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // // //         .widget-btn.whatsapp { background: #25D366; }
        
// // // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // // //         @media (max-width: 768px) {
// // // //           .global-floating-widget {
// // // //             right: 15px;
// // // //             bottom: 85px; 
// // // //             gap: 12px;
// // // //           }
// // // //           .widget-btn {
// // // //             width: 48px; height: 48px; 
// // // //           }
// // // //           /* Auto-scales the React Icons down slightly for mobile */
// // // //           .widget-btn svg {
// // // //             width: 24px !important;
// // // //             height: 24px !important;
// // // //           }
// // // //         }
// // // //       `}} />

// // // //       <HeaderServer />
      
// // // //       <main>{children}</main>

// // // //       {/* Global Floating Icons - Restored Original WA Number */}
// // // //       <div className="global-floating-widget">
// // // //         <a href="tel:+917070701373" className="widget-btn call" aria-label="Call Us">
// // // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // // //           <FaPhoneAlt size={24} />
// // // //         </a>
// // // //         <a href="https://wa.me/919560277787" target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // // //           <FaWhatsapp size={28} />
// // // //         </a>
// // // //         {/* Chatbot launcher: directly below the WhatsApp icon */}
// // // //         {chatbotEnabled && <ChatbotWidget />}
// // // //       </div>

// // // //       <ContactUsPopUp />
// // // //       <MobileBottomBarServer />
// // // //       <FooterServer />
// // // //     </>
// // // //   );
// // // // };

// // // // export default MainLayout;




// // // // import dynamic from "next/dynamic";
// // // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // // import HeaderServer from "./HeaderServer";
// // // // import FooterServer from "./FooterServer";
// // // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // // //   ssr: false, 
// // // // });

// // // // const MainLayout = ({ children }) => {
// // // //   return (
// // // //     <>
// // // //       <style dangerouslySetInnerHTML={{ __html: `
// // // //         .global-floating-widget {
// // // //           position: fixed;
// // // //           right: 20px; /* Slightly more inset for standard look */
// // // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // // //           z-index: 9999;
// // // //           display: flex;
// // // //           flex-direction: column;
// // // //           gap: 15px;
// // // //         }
        
// // // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // // //         .widget-btn {
// // // //           width: 54px; height: 54px; border-radius: 50%;
// // // //           display: flex; align-items: center; justify-content: center;
// // // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // // //         }
        
// // // //         .widget-btn:hover { 
// // // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // // //           color: white; 
// // // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // // //         }
        
// // // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // // //         .widget-btn.whatsapp { background: #25D366; }
        
// // // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // // //         @media (max-width: 768px) {
// // // //           .global-floating-widget {
// // // //             right: 15px;
// // // //             bottom: 85px; 
// // // //             gap: 12px;
// // // //           }
// // // //           .widget-btn {
// // // //             width: 48px; height: 48px; 
// // // //           }
// // // //           /* Auto-scales the React Icons down slightly for mobile */
// // // //           .widget-btn svg {
// // // //             width: 24px !important;
// // // //             height: 24px !important;
// // // //           }
// // // //         }
// // // //       `}} />

// // // //       <HeaderServer />
      
// // // //       <main>{children}</main>

// // // //       {/* Global Floating Icons - Restored Original WA Number */}
// // // //       <div className="global-floating-widget">
// // // //         <a href="tel:+917070701373" className="widget-btn call" aria-label="Call Us">
// // // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // // //           <FaPhoneAlt size={24} />
// // // //         </a>
// // // //         <a href="https://wa.me/919560277787" target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // // //           <FaWhatsapp size={28} />
// // // //         </a>
// // // //       </div>

// // // //       <ContactUsPopUp />
// // // //       <MobileBottomBarServer />
// // // //       <FooterServer />
// // // //     </>
// // // //   );
// // // // };

// // // // export default MainLayout;




// // // import dynamic from "next/dynamic";
// // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // import HeaderServer from "./HeaderServer";
// // // import FooterServer from "./FooterServer";
// // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // //   ssr: false, 
// // // });

// // // // Website chatbot (loaded after the page, never blocks rendering). Set NEXT_PUBLIC_CHATBOT_ENABLED=false to switch it off.
// // // const ChatbotWidget = dynamic(() => import("../components/chatbot/ChatbotWidget"), {
// // //   ssr: false,
// // // });
// // // const chatbotEnabled = process.env.NEXT_PUBLIC_CHATBOT_ENABLED !== "false";

// // // // Optional props are used by landing-page replicas only; the defaults keep every other page exactly as before.
// // // const MainLayout = ({
// // //   children,
// // //   callNumber = "917070701373",
// // //   whatsappNumber = "919560277787",
// // //   footerPhones = null,
// // //   showPopup = true,
// // // }) => {
// // //   return (
// // //     <>
// // //       <style dangerouslySetInnerHTML={{ __html: `
// // //         .global-floating-widget {
// // //           position: fixed;
// // //           right: 20px; /* Slightly more inset for standard look */
// // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // //           z-index: 9999;
// // //           display: flex;
// // //           flex-direction: column;
// // //           gap: 15px;
// // //         }
        
// // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // //         .widget-btn {
// // //           width: 54px; height: 54px; border-radius: 50%;
// // //           display: flex; align-items: center; justify-content: center;
// // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // //         }
        
// // //         .widget-btn:hover { 
// // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // //           color: white; 
// // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // //         }
        
// // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // //         .widget-btn.whatsapp { background: #25D366; }
        
// // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // //         @media (max-width: 768px) {
// // //           .global-floating-widget {
// // //             right: 15px;
// // //             bottom: 85px; 
// // //             gap: 12px;
// // //           }
// // //           .widget-btn {
// // //             width: 48px; height: 48px; 
// // //           }
// // //           /* Auto-scales the React Icons down slightly for mobile */
// // //           .widget-btn svg {
// // //             width: 24px !important;
// // //             height: 24px !important;
// // //           }
// // //         }
// // //       `}} />

// // //       <HeaderServer />
      
// // //       <main>{children}</main>

// // //       {/* Global Floating Icons - Restored Original WA Number */}
// // //       <div className="global-floating-widget">
// // //         <a href={`tel:+${callNumber}`} className="widget-btn call" aria-label="Call Us">
// // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // //           <FaPhoneAlt size={24} />
// // //         </a>
// // //         <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // //           <FaWhatsapp size={28} />
// // //         </a>
// // //         {/* Chatbot launcher: directly below the WhatsApp icon */}
// // //         {chatbotEnabled && <ChatbotWidget />}
// // //       </div>

// // //       {showPopup && <ContactUsPopUp />}
// // //       <MobileBottomBarServer />
// // //       <FooterServer phonesOverride={footerPhones} />
// // //     </>
// // //   );
// // // };

// // // export default MainLayout;




// // // // import dynamic from "next/dynamic";
// // // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // // import HeaderServer from "./HeaderServer";
// // // // import FooterServer from "./FooterServer";
// // // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // // //   ssr: false, 
// // // // });

// // // // const MainLayout = ({ children }) => {
// // // //   return (
// // // //     <>
// // // //       <style dangerouslySetInnerHTML={{ __html: `
// // // //         .global-floating-widget {
// // // //           position: fixed;
// // // //           right: 20px; /* Slightly more inset for standard look */
// // // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // // //           z-index: 9999;
// // // //           display: flex;
// // // //           flex-direction: column;
// // // //           gap: 15px;
// // // //         }
        
// // // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // // //         .widget-btn {
// // // //           width: 54px; height: 54px; border-radius: 50%;
// // // //           display: flex; align-items: center; justify-content: center;
// // // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // // //         }
        
// // // //         .widget-btn:hover { 
// // // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // // //           color: white; 
// // // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // // //         }
        
// // // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // // //         .widget-btn.whatsapp { background: #25D366; }
        
// // // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // // //         @media (max-width: 768px) {
// // // //           .global-floating-widget {
// // // //             right: 15px;
// // // //             bottom: 85px; 
// // // //             gap: 12px;
// // // //           }
// // // //           .widget-btn {
// // // //             width: 48px; height: 48px; 
// // // //           }
// // // //           /* Auto-scales the React Icons down slightly for mobile */
// // // //           .widget-btn svg {
// // // //             width: 24px !important;
// // // //             height: 24px !important;
// // // //           }
// // // //         }
// // // //       `}} />

// // // //       <HeaderServer />
      
// // // //       <main>{children}</main>

// // // //       {/* Global Floating Icons - Restored Original WA Number */}
// // // //       <div className="global-floating-widget">
// // // //         <a href="tel:+917070701373" className="widget-btn call" aria-label="Call Us">
// // // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // // //           <FaPhoneAlt size={24} />
// // // //         </a>
// // // //         <a href="https://wa.me/919560277787" target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // // //           <FaWhatsapp size={28} />
// // // //         </a>
// // // //       </div>

// // // //       <ContactUsPopUp />
// // // //       <MobileBottomBarServer />
// // // //       <FooterServer />
// // // //     </>
// // // //   );
// // // // };

// // // // export default MainLayout;




// // // import dynamic from "next/dynamic";
// // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // import HeaderServer from "./HeaderServer";
// // // import FooterServer from "./FooterServer";
// // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // //   ssr: false, 
// // // });

// // // // Website chatbot (loaded after the page, never blocks rendering). Set NEXT_PUBLIC_CHATBOT_ENABLED=false to switch it off.
// // // const ChatbotWidget = dynamic(() => import("../components/chatbot/ChatbotWidget"), {
// // //   ssr: false,
// // // });
// // // const chatbotEnabled = process.env.NEXT_PUBLIC_CHATBOT_ENABLED !== "false";

// // // const MainLayout = ({ children }) => {
// // //   return (
// // //     <>
// // //       <style dangerouslySetInnerHTML={{ __html: `
// // //         .global-floating-widget {
// // //           position: fixed;
// // //           right: 20px; /* Slightly more inset for standard look */
// // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // //           z-index: 9999;
// // //           display: flex;
// // //           flex-direction: column;
// // //           gap: 15px;
// // //         }
        
// // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // //         .widget-btn {
// // //           width: 54px; height: 54px; border-radius: 50%;
// // //           display: flex; align-items: center; justify-content: center;
// // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // //         }
        
// // //         .widget-btn:hover { 
// // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // //           color: white; 
// // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // //         }
        
// // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // //         .widget-btn.whatsapp { background: #25D366; }
        
// // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // //         @media (max-width: 768px) {
// // //           .global-floating-widget {
// // //             right: 15px;
// // //             bottom: 85px; 
// // //             gap: 12px;
// // //           }
// // //           .widget-btn {
// // //             width: 48px; height: 48px; 
// // //           }
// // //           /* Auto-scales the React Icons down slightly for mobile */
// // //           .widget-btn svg {
// // //             width: 24px !important;
// // //             height: 24px !important;
// // //           }
// // //         }
// // //       `}} />

// // //       <HeaderServer />
      
// // //       <main>{children}</main>

// // //       {/* Global Floating Icons - Restored Original WA Number */}
// // //       <div className="global-floating-widget">
// // //         <a href="tel:+917070701373" className="widget-btn call" aria-label="Call Us">
// // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // //           <FaPhoneAlt size={24} />
// // //         </a>
// // //         <a href="https://wa.me/919560277787" target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // //           <FaWhatsapp size={28} />
// // //         </a>
// // //         {/* Chatbot launcher: directly below the WhatsApp icon */}
// // //         {chatbotEnabled && <ChatbotWidget />}
// // //       </div>

// // //       <ContactUsPopUp />
// // //       <MobileBottomBarServer />
// // //       <FooterServer />
// // //     </>
// // //   );
// // // };

// // // export default MainLayout;




// // // import dynamic from "next/dynamic";
// // // import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
// // // import HeaderServer from "./HeaderServer";
// // // import FooterServer from "./FooterServer";
// // // import MobileBottomBarServer from "./MobileBottomBarServer";

// // // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// // //   ssr: false, 
// // // });

// // // const MainLayout = ({ children }) => {
// // //   return (
// // //     <>
// // //       <style dangerouslySetInnerHTML={{ __html: `
// // //         .global-floating-widget {
// // //           position: fixed;
// // //           right: 20px; /* Slightly more inset for standard look */
// // //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// // //           z-index: 9999;
// // //           display: flex;
// // //           flex-direction: column;
// // //           gap: 15px;
// // //         }
        
// // //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// // //         .widget-btn {
// // //           width: 54px; height: 54px; border-radius: 50%;
// // //           display: flex; align-items: center; justify-content: center;
// // //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// // //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// // //         }
        
// // //         .widget-btn:hover { 
// // //           transform: translateY(-5px); /* Pops up slightly on hover */
// // //           color: white; 
// // //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// // //         }
        
// // //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// // //         .widget-btn.whatsapp { background: #25D366; }
        
// // //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// // //         @media (max-width: 768px) {
// // //           .global-floating-widget {
// // //             right: 15px;
// // //             bottom: 85px; 
// // //             gap: 12px;
// // //           }
// // //           .widget-btn {
// // //             width: 48px; height: 48px; 
// // //           }
// // //           /* Auto-scales the React Icons down slightly for mobile */
// // //           .widget-btn svg {
// // //             width: 24px !important;
// // //             height: 24px !important;
// // //           }
// // //         }
// // //       `}} />

// // //       <HeaderServer />
      
// // //       <main>{children}</main>

// // //       {/* Global Floating Icons - Restored Original WA Number */}
// // //       <div className="global-floating-widget">
// // //         <a href="tel:+917070701373" className="widget-btn call" aria-label="Call Us">
// // //           {/* 🌟 FIX: Increased Icon Sizes */}
// // //           <FaPhoneAlt size={24} />
// // //         </a>
// // //         <a href="https://wa.me/919560277787" target="_blank" rel="noopener noreferrer" className="widget-btn whatsapp" aria-label="WhatsApp Us">
// // //           <FaWhatsapp size={28} />
// // //         </a>
// // //       </div>

// // //       <ContactUsPopUp />
// // //       <MobileBottomBarServer />
// // //       <FooterServer />
// // //     </>
// // //   );
// // // };

// // // export default MainLayout;




// // import dynamic from "next/dynamic";
// // import HeaderServer from "./HeaderServer";
// // import FooterServer from "./FooterServer";
// // import MobileBottomBarServer from "./MobileBottomBarServer";
// // // Task 33: floating Call / WhatsApp numbers (+ chatbot) now come from CMS > Global Site Settings
// // import FloatingContactWidget from "./FloatingContactWidget";

// // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// //   ssr: false, 
// // });

// // // Optional props are used by landing-page replicas only; the defaults keep every other page exactly as before.
// // const MainLayout = ({
// //   children,
// //   callNumber = null, // null = use the Global Site Settings number (landing replicas pass their own)
// //   whatsappNumber = null,
// //   footerPhones = null,
// //   showPopup = true,
// // }) => {
// //   return (
// //     <>
// //       <style dangerouslySetInnerHTML={{ __html: `
// //         .global-floating-widget {
// //           position: fixed;
// //           right: 20px; /* Slightly more inset for standard look */
// //           bottom: 90px; /* Shifted up to avoid overlapping with bottom bars */
// //           z-index: 9999;
// //           display: flex;
// //           flex-direction: column;
// //           gap: 15px;
// //         }
        
// //         /* 🌟 FIX: Increased base size for Desktop (54px) */
// //         .widget-btn {
// //           width: 54px; height: 54px; border-radius: 50%;
// //           display: flex; align-items: center; justify-content: center;
// //           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
// //           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
// //         }
        
// //         .widget-btn:hover { 
// //           transform: translateY(-5px); /* Pops up slightly on hover */
// //           color: white; 
// //           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
// //         }
        
// //         .widget-btn.call { background: var(--hc-primary, #ff914d); }
// //         .widget-btn.whatsapp { background: #25D366; }
        
// //         /* 🌟 FIX: Standard Mobile Sizing (48px) */
// //         @media (max-width: 768px) {
// //           .global-floating-widget {
// //             right: 15px;
// //             bottom: 85px; 
// //             gap: 12px;
// //           }
// //           .widget-btn {
// //             width: 48px; height: 48px; 
// //           }
// //           /* Auto-scales the React Icons down slightly for mobile */
// //           .widget-btn svg {
// //             width: 24px !important;
// //             height: 24px !important;
// //           }
// //         }
// //       `}} />

// //       <HeaderServer />
      
// //       <main>{children}</main>

// //       {/* Global Floating Icons - numbers from CMS > Global Site Settings */}
// //       <FloatingContactWidget callNumber={callNumber} whatsappNumber={whatsappNumber} />

// //       {showPopup && <ContactUsPopUp />}
// //       <MobileBottomBarServer />
// //       <FooterServer phonesOverride={footerPhones} />
// //     </>
// //   );
// // };

// // export default MainLayout;



// import HeaderServer from "./HeaderServer";
// import FooterServer from "./FooterServer";
// import MobileBottomBarServer from "./MobileBottomBarServer";
// // Task 33: floating Call / WhatsApp numbers (+ chatbot) now come from CMS > Global Site Settings
// import FloatingContactWidget from "./FloatingContactWidget";

// // const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
// //   ssr: false, 
// // });

// import { DeferredPopup } from "../common/DeferredWidgets";

// // Optional props are used by landing-page replicas only; the defaults keep every other page exactly as before.
// const MainLayout = ({
//   children,
//   callNumber = null, // null = use the Global Site Settings number (landing replicas pass their own)
//   whatsappNumber = null,
//   footerPhones = null,
//   showPopup = true,
// }) => {
//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: `
//         .global-floating-widget {
//           position: fixed;
//           right: 20px; /* Slightly more inset for standard look */
//           bottom: 24px; /* No bottom bar on desktop, so sit close to the edge */
//           z-index: 9999;
//           display: flex;
//           flex-direction: column;
//           gap: 15px;
//         }
        
//         /* 🌟 FIX: Increased base size for Desktop (54px) */
//         .widget-btn {
//           width: 54px; height: 54px; border-radius: 50%;
//           display: flex; align-items: center; justify-content: center;
//           color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
//           transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
//         }
        
//         .widget-btn:hover { 
//           transform: translateY(-5px); /* Pops up slightly on hover */
//           color: white; 
//           box-shadow: 0 15px 35px rgba(0,0,0,0.3);
//         }
        
//         .widget-btn.call { background: var(--hc-primary, #ff914d); }
//         .widget-btn.whatsapp { background: #25D366; }
        
//         /* 🌟 FIX: Standard Mobile Sizing (48px) */
//         @media (max-width: 768px) {
//           .global-floating-widget {
//             right: 15px;
//             bottom: 85px; 
//             gap: 12px;
//           }
//           .widget-btn {
//             width: 48px; height: 48px; 
//           }
//           /* Auto-scales the React Icons down slightly for mobile */
//           .widget-btn svg {
//             width: 24px !important;
//             height: 24px !important;
//           }
//         }

//                 /* Phones / tablets: Call, WhatsApp and chatbot are all the same smaller size */
//         @media (max-width: 991.98px) {
//           .global-floating-widget {
//             right: 10px;
//             bottom: calc(72px + env(safe-area-inset-bottom, 0px));
//             gap: 8px;
//             align-items: center;
//           }
//           .global-floating-widget .widget-btn {
//             position: relative;
//             width: 40px; height: 40px;
//           }
//           /* 44px tap area around the 40px circle */
//           .global-floating-widget .widget-btn::after {
//             content: ""; position: absolute; inset: -2px;
//           }
//           .global-floating-widget .widget-btn svg { width: 18px !important; height: 18px !important; }
//           .global-floating-widget .widget-btn.whatsapp svg { width: 22px !important; height: 22px !important; }
//         }
//       `}} />

//       <HeaderServer />
      
//       <main>{children}</main>

//       {/* Global Floating Icons - numbers from CMS > Global Site Settings */}
//       <FloatingContactWidget callNumber={callNumber} whatsappNumber={whatsappNumber} />

//       {/* {showPopup && <ContactUsPopUp />} */}
//       {showPopup && <DeferredPopup />}
//       <MobileBottomBarServer />
//       <FooterServer phonesOverride={footerPhones} />
//     </>
//   );
// };

// export default MainLayout;




import HeaderServer from "./HeaderServer";
import Breadcrumbs from "../components/Breadcrumbs";
import FooterServer from "./FooterServer";
import MobileBottomBarServer from "./MobileBottomBarServer";
// Task 33: floating Call / WhatsApp numbers (+ chatbot) now come from CMS > Global Site Settings
import FloatingContactWidget from "./FloatingContactWidget";

// const ContactUsPopUp = dynamic(() => import("../components/ContactUsPopUp"), { 
//   ssr: false, 
// });

import { DeferredPopup } from "../common/DeferredWidgets";

// Optional props are used by landing-page replicas only; the defaults keep every other page exactly as before.
const MainLayout = ({
  children,
  callNumber = null, // null = use the Global Site Settings number (landing replicas pass their own)
  whatsappNumber = null,
  footerPhones = null,
  showPopup = true,
  breadcrumbs = null,
}) => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .global-floating-widget {
          position: fixed;
          right: 20px; /* Slightly more inset for standard look */
          bottom: 24px; /* No bottom bar on desktop, so sit close to the edge */
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        /* 🌟 FIX: Increased base size for Desktop (54px) */
        .widget-btn {
          width: 54px; height: 54px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease; text-decoration: none;
        }
        
        .widget-btn:hover { 
          transform: translateY(-5px); /* Pops up slightly on hover */
          color: white; 
          box-shadow: 0 15px 35px rgba(0,0,0,0.3);
        }
        
        .widget-btn.call { background: var(--hc-primary, #ff914d); }
        .widget-btn.whatsapp { background: #25D366; }
        
        /* 🌟 FIX: Standard Mobile Sizing (48px) */
        @media (max-width: 768px) {
          .global-floating-widget {
            right: 15px;
            bottom: 85px; 
            gap: 12px;
          }
          .widget-btn {
            width: 48px; height: 48px; 
          }
          /* Auto-scales the React Icons down slightly for mobile */
          .widget-btn svg {
            width: 24px !important;
            height: 24px !important;
          }
        }

                /* Phones / tablets: Call, WhatsApp and chatbot are all the same smaller size */
        @media (max-width: 991.98px) {
          .global-floating-widget {
            right: 10px;
            bottom: calc(72px + env(safe-area-inset-bottom, 0px));
            gap: 8px;
            align-items: center;
          }
          .global-floating-widget .widget-btn {
            position: relative;
            width: 40px; height: 40px;
          }
          /* 44px tap area around the 40px circle */
          .global-floating-widget .widget-btn::after {
            content: ""; position: absolute; inset: -2px;
          }
          .global-floating-widget .widget-btn svg { width: 18px !important; height: 18px !important; }
          .global-floating-widget .widget-btn.whatsapp svg { width: 22px !important; height: 22px !important; }
        }
      `}} />

      <HeaderServer />
      <Breadcrumbs items={breadcrumbs} />
      
      <main>{children}</main>

      {/* Global Floating Icons - numbers from CMS > Global Site Settings */}
      <FloatingContactWidget callNumber={callNumber} whatsappNumber={whatsappNumber} />

      {/* {showPopup && <ContactUsPopUp />} */}
      {showPopup && <DeferredPopup />}
      <MobileBottomBarServer />
      <FooterServer phonesOverride={footerPhones} />
    </>
  );
};

export default MainLayout;