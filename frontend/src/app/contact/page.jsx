// // // // // // import React, { cache } from "react";
// // // // // // import MainLayout from "../layouts/MainLayout";
// // // // // // import ContactForm from "./ContactForm";
// // // // // // import MapSection from "../components/MapSection";
// // // // // // import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// // // // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // // // import JsonLd from "../components/JsonLd";

// // // // // // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // // // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // // // // // const safeEyebrowTag = (t) => (t === "span" || TAGS.includes(t) ? t : "span");

// // // // // // const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// // // // // // const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// // // // // // const DEFAULT_CONTACT_CONTENT = {
// // // // // //   banner: {
// // // // // //     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
// // // // // //     eyebrow: "Get in Touch",
// // // // // //     eyebrowTag: "span",
// // // // // //     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
// // // // // //     descriptionColor: "#ffffff", descriptionFontSize: 18,
// // // // // //     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
// // // // // //   },
// // // // // //   cards: [
// // // // // //     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
// // // // // //       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
// // // // // //       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
// // // // // //     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
// // // // // //       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
// // // // // //       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
// // // // // //     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
// // // // // //       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
// // // // // //     { id: "4", icon: "FaTools", title: "Workshop", rows: [
// // // // // //       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
// // // // // //   ],
// // // // // //   experienceCenters: {
// // // // // //     heading: "Experience Centers", icon: "FaStore",
// // // // // //     centers: [
// // // // // //       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
// // // // // //       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
// // // // // //       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
// // // // // //     ],
// // // // // //   },
// // // // // //   mapSection: {
// // // // // //     heading: "Find Us Here",
// // // // // //     locations: [],
// // // // // //   },
// // // // // // };

// // // // // // export const revalidate = 60; 

// // // // // // const getBaseUrl = () => {
// // // // // //   return process.env.NODE_ENV === "development"
// // // // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;
// // // // // // };

// // // // // // const getSeoData = cache(async function getSeoData() {
// // // // // //   try {
// // // // // //     const baseURL = getBaseUrl();
// // // // // //     const res = await fetch(
// // // // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
// // // // // //       { next: { revalidate: 60 } }
// // // // // //     );
// // // // // //     if (!res.ok) return null;
// // // // // //     return await res.json();
// // // // // //   } catch (err) {
// // // // // //     console.error("SEO Fetch Error:", err);
// // // // // //     return null;
// // // // // //   }
// // // // // // });

// // // // // // const getContactPageContent = cache(async function getContactPageContent() {
// // // // // //   try {
// // // // // //     const baseURL = getBaseUrl();
// // // // // //     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
// // // // // //     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
// // // // // //     const data = await res.json();
// // // // // //     const row = Array.isArray(data) ? data[0] : data;
// // // // // //     let parsed = row?.json_content;
// // // // // //     if (typeof parsed === "string") parsed = JSON.parse(parsed);
// // // // // //     return parsed && typeof parsed === "object"
// // // // // //       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
// // // // // //       : DEFAULT_CONTACT_CONTENT;
// // // // // //   } catch (err) {
// // // // // //     console.error("Contact CMS Fetch Error:", err);
// // // // // //     return DEFAULT_CONTACT_CONTENT;
// // // // // //   }
// // // // // // });

// // // // // // export async function generateMetadata() {
// // // // // //   const seo = await getSeoData();

// // // // // //   const title =
// // // // // //     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
// // // // // //   const description =
// // // // // //     seo?.meta_description ||
// // // // // //     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

// // // // // //   const ogTitle = seo?.og_title || title;
// // // // // //   const ogDescription = seo?.og_description || description;

// // // // // //   const canonical = getCanonicalUrl({
// // // // // //     canonicalUrl: seo?.canonical_url,
// // // // // //     fallbackPath: "/contact",
// // // // // //   });
// // // // // //   const { index, follow } = seo
// // // // // //     ? getRobotsDirectives(seo)
// // // // // //     : { index: true, follow: true };

// // // // // //   return {
// // // // // //     title,
// // // // // //     description,
// // // // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // // // //     alternates: { canonical },
// // // // // //     robots: { index, follow },
// // // // // //     openGraph: {
// // // // // //       title: ogTitle,
// // // // // //       description: ogDescription,
// // // // // //       url: canonical,
// // // // // //       type: "website",
// // // // // //       images: seo?.og_image
// // // // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // // // //     },
// // // // // //   };
// // // // // // }

// // // // // // export default async function Contact() {
// // // // // //   // These requests are independent; run them concurrently to reduce server wait time.
// // // // // //   const [seo, contactContent] = await Promise.all([
// // // // // //     getSeoData(),
// // // // // //     getContactPageContent(),
// // // // // //   ]);

// // // // // //   const {
// // // // // //     banner = DEFAULT_CONTACT_CONTENT.banner,
// // // // // //     cards = DEFAULT_CONTACT_CONTENT.cards,
// // // // // //     experienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
// // // // // //     mapSection = DEFAULT_CONTACT_CONTENT.mapSection,
// // // // // //   } = contactContent;

// // // // // //   return (
// // // // // //     <MainLayout>
// // // // // //       <JsonLd data={seo?.custom_schema} />
// // // // // //       <style dangerouslySetInnerHTML={{__html: `
// // // // // //         .contact-page-main .contact-hero {
// // // // // //           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
// // // // // //           padding: 100px 0 160px; 
// // // // // //           position: relative;
// // // // // //         }
// // // // // //         .contact-page-main .contact-hero::after {
// // // // // //           content: '';
// // // // // //           position: absolute;
// // // // // //           bottom: 0;
// // // // // //           left: 0;
// // // // // //           right: 0;
// // // // // //           height: 100px;
// // // // // //           background: linear-gradient(to top, #f8f9fa, transparent);
// // // // // //         }
// // // // // //         .contact-page-main .contact-overlap-container {
// // // // // //           margin-top: -100px;
// // // // // //           position: relative;
// // // // // //           z-index: 10;
// // // // // //         }
// // // // // //         .contact-page-main .contact-info-card {
// // // // // //           background: #ffffff;
// // // // // //           padding: 30px;
// // // // // //           border-radius: 16px;
// // // // // //           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
// // // // // //           border: 1px solid rgba(0,0,0,0.03);
// // // // // //           height: 100%;
// // // // // //           transition: all 0.3s ease;
// // // // // //           display: flex;
// // // // // //           align-items: flex-start;
// // // // // //           gap: 20px;
// // // // // //         }
// // // // // //         .contact-page-main .contact-info-card:hover {
// // // // // //           transform: translateY(-5px);
// // // // // //           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
// // // // // //           border-color: #ff914d;
// // // // // //         }
// // // // // //         .contact-page-main .contact-icon-wrapper {
// // // // // //           width: 55px;
// // // // // //           height: 55px;
// // // // // //           min-width: 55px;
// // // // // //           background: #fff4ed;
// // // // // //           color: #ff914d;
// // // // // //           border-radius: 50%;
// // // // // //           display: flex;
// // // // // //           align-items: center;
// // // // // //           justify-content: center;
// // // // // //           font-size: 22px;
// // // // // //         }
// // // // // //         .contact-page-main .contact-card-title {
// // // // // //           font-family: var(--font-outfit), sans-serif;
// // // // // //           font-weight: 700;
// // // // // //           font-size: 1.1rem;
// // // // // //           color: #0f172a;
// // // // // //           margin-bottom: 8px;
// // // // // //         }
// // // // // //         .contact-page-main .contact-card-text {
// // // // // //           font-family: var(--font-poppins), sans-serif;
// // // // // //           font-size: 0.95rem;
// // // // // //           color: #475569;
// // // // // //           margin-bottom: 0;
// // // // // //           line-height: 1.6;
// // // // // //         }
// // // // // //         .contact-page-main .contact-card-link {
// // // // // //           color: #475569;
// // // // // //           text-decoration: none;
// // // // // //           transition: 0.3s;
// // // // // //         }
// // // // // //         .contact-page-main .contact-card-link:hover {
// // // // // //           color: #ff914d;
// // // // // //         }
// // // // // //         .contact-page-main .form-wrapper-card {
// // // // // //           background: #ffffff;
// // // // // //           padding: 40px;
// // // // // //           border-radius: 20px;
// // // // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // // // //           border: 1px solid rgba(0,0,0,0.02);
// // // // // //         }
// // // // // //         .contact-page-main .contact-hero .hero-eyebrow {
// // // // // //           display: inline;
// // // // // //           margin: 0;
// // // // // //           line-height: inherit;
// // // // // //           font-size: inherit;
// // // // // //           font-weight: inherit !important;
// // // // // //         }
// // // // // //         .contact-page-main .hero-dynamic-text {
// // // // // //           color: var(--hero-text-color) !important;
// // // // // //         }
// // // // // //         .contact-page-main {
// // // // // //           overflow-x: clip;
// // // // // //           max-width: 100%;
// // // // // //         }

// // // // // //         /* Keep the same desktop design while reducing excess vertical space on phones. */
// // // // // //         @media (max-width: 767.98px) {
// // // // // //           .contact-page-main .contact-hero {
// // // // // //             padding: 56px 0 96px;
// // // // // //           }
// // // // // //           .contact-page-main .contact-overlap-container {
// // // // // //             margin-top: -64px;
// // // // // //           }
// // // // // //           .contact-page-main .contact-info-card {
// // // // // //             padding: 22px;
// // // // // //           }
// // // // // //           .contact-page-main .form-wrapper-card {
// // // // // //             padding: 22px;
// // // // // //             border-radius: 16px;
// // // // // //           }
// // // // // //           .contact-page-main .row.g-5 {
// // // // // //             --bs-gutter-y: 2rem;
// // // // // //           }
// // // // // //         }
// // // // // //       `}} />

// // // // // //       <main className="contact-page-main bg-light pb-0 overflow-hidden">
        
// // // // // //         {/* --- PREMIUM HERO SECTION --- */}
// // // // // //         <section className="contact-hero text-center text-lg-start"
// // // // // //           style={{ background: `linear-gradient(135deg, ${banner?.bgColorStart || "#0f172a"} 0%, ${banner?.bgColorEnd || "#1e293b"} 100%)` }}>
// // // // // //           <div className="container">
// // // // // //             <div className="row align-items-center">
// // // // // //               <div className="col-lg-8 mx-auto text-center">
// // // // // //                 {React.createElement(
// // // // // //                   safeEyebrowTag(banner.eyebrowTag),
// // // // // //                   {
// // // // // //                     className: `hero-dynamic-text${safeEyebrowTag(banner.eyebrowTag) !== "span" ? " hero-eyebrow" : ""}`,
// // // // // //                     style: { opacity: 0.9, "--hero-text-color": banner.headingColor || "#ffffff" },
// // // // // //                   },
// // // // // //                   banner.eyebrow
// // // // // //                 )}
// // // // // //                 {React.createElement(
// // // // // //                   safeTag(banner.headingTag, "h1"),
// // // // // //                   { className: "font-outfit fw-bold mb-3 hero-dynamic-text", style: { fontSize: 'clamp(2.5rem, 5vw, 4rem)', "--hero-text-color": banner.headingColor || "#ffffff" } },
// // // // // //                   banner.heading
// // // // // //                 )}
// // // // // //                 <p className="font-poppins mx-auto" style={{ maxWidth: '600px', fontSize: `${banner.descriptionFontSize || 18}px`, color: banner.descriptionColor || "#ffffff" }}>
// // // // // //                   {banner.description}
// // // // // //                 </p>
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </section>

// // // // // //         {/* --- OVERLAPPING CONTENT SECTION --- */}
// // // // // //         <section className="contact-overlap-container pb-5">
// // // // // //           <div className="container">
// // // // // //             <div className="row g-5">
              
// // // // // //               {/* LEFT: Contact Information Grid */}
// // // // // //               <div className="col-lg-7">
// // // // // //                 <div className="row g-4">
// // // // // //                   {(Array.isArray(cards) ? cards : []).map((card) => (
// // // // // //                     <div className="col-md-6" key={card.id}>
// // // // // //                       <div className="contact-info-card flex-column align-items-start gap-3">
// // // // // //                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
// // // // // //                         <div className="w-100">
// // // // // //                           <h4 className="contact-card-title">{card.title}</h4>
// // // // // //                           {card.rows.map((row, i) => row.label ? (
// // // // // //                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
// // // // // //                               <span className="contact-card-text small">{row.label}</span>
// // // // // //                               {row.link ? (
// // // // // //                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
// // // // // //                                   {row.value}
// // // // // //                                 </a>
// // // // // //                               ) : (
// // // // // //                                 <span className="fw-bold text-dark">{row.value}</span>
// // // // // //                               )}
// // // // // //                             </div>
// // // // // //                           ) : (
// // // // // //                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
// // // // // //                           ))}
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   ))}

// // // // // //                   {/* Experience Centers Card (Full Width) */}
// // // // // //                   <div className="col-md-12">
// // // // // //                     <div className="contact-info-card flex-column align-items-start gap-3">
// // // // // //                       <div className="d-flex align-items-center gap-3 w-100 border-bottom pb-3">
// // // // // //                          <div className="contact-icon-wrapper">
// // // // // //                            <RenderIcon name={experienceCenters.icon} />
// // // // // //                          </div>
// // // // // //                          <h4 className="contact-card-title mb-0 fs-4">{experienceCenters.heading}</h4>
// // // // // //                       </div>

// // // // // //                       <div className="row g-4 w-100 mx-0 pt-2">
// // // // // //                         {experienceCenters.centers.map((center) => (
// // // // // //                           <div className="col-md-6" key={center.id}>
// // // // // //                             <h6 className="font-outfit fw-bold mb-1" style={{color: '#ff914d', fontSize: '15px'}}>
// // // // // //                               {center.heading}
// // // // // //                             </h6>
// // // // // //                             <p className="contact-card-text small">
// // // // // //                               {center.address}
// // // // // //                             </p>
// // // // // //                           </div>
// // // // // //                         ))}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   </div>

// // // // // //                 </div>
// // // // // //               </div>

// // // // // //               {/* RIGHT: Contact Form Component */}
// // // // // //               <div className="col-lg-5">
// // // // // //                 <div className="form-wrapper-card h-100 sticky-lg-top" style={{top: '100px', zIndex: '5'}}>
// // // // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 text-center">Send a Message</h3>
// // // // // //                   <ContactForm />
// // // // // //                 </div>
// // // // // //               </div>

// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </section>

// // // // // //         {/* --- MAP SECTION --- */}
// // // // // //         <div className="mt-5">
// // // // // //           <MapSection locations={mapSection?.locations ?? []} heading={mapSection?.heading} headingTag={safeTag(mapSection?.headingTag, "h2")} />
// // // // // //         </div>
        
// // // // // //       </main>
// // // // // //     </MainLayout>
// // // // // //   );
// // // // // // }



// // // // // import React, { cache } from "react";
// // // // // import MainLayout from "../layouts/MainLayout";
// // // // // import ContactForm from "./ContactForm";
// // // // // import MapSection from "../components/MapSection";
// // // // // import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// // // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // // import JsonLd from "../components/JsonLd";

// // // // // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // // // // const safeEyebrowTag = (t) => (t === "span" || TAGS.includes(t) ? t : "span");

// // // // // const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// // // // // const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// // // // // const DEFAULT_CONTACT_CONTENT = {
// // // // //   banner: {
// // // // //     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
// // // // //     eyebrow: "Get in Touch",
// // // // //     eyebrowTag: "span",
// // // // //     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
// // // // //     descriptionColor: "#ffffff", descriptionFontSize: 18,
// // // // //     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
// // // // //   },
// // // // //   cards: [
// // // // //     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
// // // // //       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
// // // // //       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
// // // // //     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
// // // // //       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
// // // // //       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
// // // // //     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
// // // // //       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
// // // // //     { id: "4", icon: "FaTools", title: "Workshop", rows: [
// // // // //       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
// // // // //   ],
// // // // //   experienceCenters: {
// // // // //     heading: "Experience Centers", icon: "FaStore",
// // // // //     centers: [
// // // // //       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
// // // // //       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
// // // // //       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
// // // // //     ],
// // // // //   },
// // // // //   mapSection: {
// // // // //     heading: "Find Us Here",
// // // // //     locations: [],
// // // // //   },
// // // // // };

// // // // // export const revalidate = 60; 

// // // // // const getBaseUrl = () => {
// // // // //   return process.env.NODE_ENV === "development"
// // // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;
// // // // // };

// // // // // const getSeoData = cache(async function getSeoData() {
// // // // //   try {
// // // // //     const baseURL = getBaseUrl();
// // // // //     const res = await fetch(
// // // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
// // // // //       { next: { revalidate: 60 } }
// // // // //     );
// // // // //     if (!res.ok) return null;
// // // // //     return await res.json();
// // // // //   } catch (err) {
// // // // //     console.error("SEO Fetch Error:", err);
// // // // //     return null;
// // // // //   }
// // // // // });

// // // // // const getContactPageContent = cache(async function getContactPageContent() {
// // // // //   try {
// // // // //     const baseURL = getBaseUrl();
// // // // //     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
// // // // //     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
// // // // //     const data = await res.json();
// // // // //     const row = Array.isArray(data) ? data[0] : data;
// // // // //     let parsed = row?.json_content;
// // // // //     if (typeof parsed === "string") parsed = JSON.parse(parsed);
// // // // //     return parsed && typeof parsed === "object"
// // // // //       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
// // // // //       : DEFAULT_CONTACT_CONTENT;
// // // // //   } catch (err) {
// // // // //     console.error("Contact CMS Fetch Error:", err);
// // // // //     return DEFAULT_CONTACT_CONTENT;
// // // // //   }
// // // // // });

// // // // // export async function generateMetadata() {
// // // // //   const seo = await getSeoData();

// // // // //   const title =
// // // // //     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
// // // // //   const description =
// // // // //     seo?.meta_description ||
// // // // //     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

// // // // //   const ogTitle = seo?.og_title || title;
// // // // //   const ogDescription = seo?.og_description || description;

// // // // //   const canonical = getCanonicalUrl({
// // // // //     canonicalUrl: seo?.canonical_url,
// // // // //     fallbackPath: "/contact",
// // // // //   });
// // // // //   const { index, follow } = seo
// // // // //     ? getRobotsDirectives(seo)
// // // // //     : { index: true, follow: true };

// // // // //   return {
// // // // //     title,
// // // // //     description,
// // // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // // //     alternates: { canonical },
// // // // //     robots: { index, follow },
// // // // //     openGraph: {
// // // // //       title: ogTitle,
// // // // //       description: ogDescription,
// // // // //       url: canonical,
// // // // //       type: "website",
// // // // //       images: seo?.og_image
// // // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // // //     },
// // // // //   };
// // // // // }

// // // // // export default async function Contact() {
// // // // //   // These requests are independent; run them concurrently to reduce server wait time.
// // // // //   const [seo, contactContent] = await Promise.all([
// // // // //     getSeoData(),
// // // // //     getContactPageContent(),
// // // // //   ]);

// // // // //   const {
// // // // //     banner = DEFAULT_CONTACT_CONTENT.banner,
// // // // //     cards = DEFAULT_CONTACT_CONTENT.cards,
// // // // //     experienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
// // // // //     mapSection = DEFAULT_CONTACT_CONTENT.mapSection,
// // // // //   } = contactContent;

// // // // //   return (
// // // // //     <MainLayout>
// // // // //       <JsonLd data={seo?.custom_schema} />
// // // // //       <style dangerouslySetInnerHTML={{__html: `
// // // // //         .contact-page-main .contact-hero {
// // // // //           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
// // // // //           padding: 100px 0 160px; 
// // // // //           position: relative;
// // // // //         }
// // // // //         .contact-page-main .contact-hero::after {
// // // // //           content: '';
// // // // //           position: absolute;
// // // // //           bottom: 0;
// // // // //           left: 0;
// // // // //           right: 0;
// // // // //           height: 100px;
// // // // //           background: linear-gradient(to top, #f8f9fa, transparent);
// // // // //         }
// // // // //         .contact-page-main .contact-overlap-container {
// // // // //           margin-top: -100px;
// // // // //           position: relative;
// // // // //           z-index: 10;
// // // // //         }
// // // // //         .contact-page-main .contact-info-card {
// // // // //           background: #ffffff;
// // // // //           padding: 30px;
// // // // //           border-radius: 16px;
// // // // //           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
// // // // //           border: 1px solid rgba(0,0,0,0.03);
// // // // //           height: 100%;
// // // // //           transition: all 0.3s ease;
// // // // //           display: flex;
// // // // //           align-items: flex-start;
// // // // //           gap: 20px;
// // // // //         }
// // // // //         .contact-page-main .contact-info-card:hover {
// // // // //           transform: translateY(-5px);
// // // // //           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
// // // // //           border-color: #ff914d;
// // // // //         }
// // // // //         .contact-page-main .contact-icon-wrapper {
// // // // //           width: 55px;
// // // // //           height: 55px;
// // // // //           min-width: 55px;
// // // // //           background: #fff4ed;
// // // // //           color: #ff914d;
// // // // //           border-radius: 50%;
// // // // //           display: flex;
// // // // //           align-items: center;
// // // // //           justify-content: center;
// // // // //           font-size: 22px;
// // // // //         }
// // // // //         .contact-page-main .contact-card-title {
// // // // //           font-family: var(--dynamic-heading-font), sans-serif;
// // // // //           font-weight: 700;
// // // // //           font-size: 1.1rem;
// // // // //           color: #0f172a;
// // // // //           margin-bottom: 8px;
// // // // //         }
// // // // //         .contact-page-main .contact-card-text {
// // // // //           font-family: var(--dynamic-paragraph-font), sans-serif;
// // // // //           font-size: 0.95rem;
// // // // //           color: #475569;
// // // // //           margin-bottom: 0;
// // // // //           line-height: 1.6;
// // // // //         }
// // // // //         .contact-page-main .contact-card-link {
// // // // //           color: #475569;
// // // // //           text-decoration: none;
// // // // //           transition: 0.3s;
// // // // //         }
// // // // //         .contact-page-main .contact-card-link:hover {
// // // // //           color: #ff914d;
// // // // //         }
// // // // //         .contact-page-main .form-wrapper-card {
// // // // //           background: #ffffff;
// // // // //           padding: 40px;
// // // // //           border-radius: 20px;
// // // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // // //           border: 1px solid rgba(0,0,0,0.02);
// // // // //         }
// // // // //         .contact-page-main .contact-hero .hero-eyebrow {
// // // // //           display: inline;
// // // // //           margin: 0;
// // // // //           line-height: inherit;
// // // // //           font-size: inherit;
// // // // //           font-weight: inherit !important;
// // // // //         }
// // // // //         .contact-page-main .hero-dynamic-text {
// // // // //           color: var(--hero-text-color) !important;
// // // // //         }
// // // // //         .contact-page-main {
// // // // //           overflow-x: clip;
// // // // //           max-width: 100%;
// // // // //         }

// // // // //         /* Keep the same desktop design while reducing excess vertical space on phones. */
// // // // //         @media (max-width: 767.98px) {
// // // // //           .contact-page-main .contact-hero {
// // // // //             padding: 56px 0 96px;
// // // // //           }
// // // // //           .contact-page-main .contact-overlap-container {
// // // // //             margin-top: -64px;
// // // // //           }
// // // // //           .contact-page-main .contact-info-card {
// // // // //             padding: 22px;
// // // // //           }
// // // // //           .contact-page-main .form-wrapper-card {
// // // // //             padding: 22px;
// // // // //             border-radius: 16px;
// // // // //           }
// // // // //           .contact-page-main .row.g-5 {
// // // // //             --bs-gutter-y: 2rem;
// // // // //           }
// // // // //         }
// // // // //       `}} />

// // // // //       <main className="contact-page-main bg-light pb-0 overflow-hidden">
        
// // // // //         {/* --- PREMIUM HERO SECTION --- */}
// // // // //         <section className="contact-hero text-center text-lg-start"
// // // // //           style={{ background: `linear-gradient(135deg, ${banner?.bgColorStart || "#0f172a"} 0%, ${banner?.bgColorEnd || "#1e293b"} 100%)` }}>
// // // // //           <div className="container">
// // // // //             <div className="row align-items-center">
// // // // //               <div className="col-lg-8 mx-auto text-center">
// // // // //                 {React.createElement(
// // // // //                   safeEyebrowTag(banner.eyebrowTag),
// // // // //                   {
// // // // //                     className: `hero-dynamic-text${safeEyebrowTag(banner.eyebrowTag) !== "span" ? " hero-eyebrow" : ""}`,
// // // // //                     style: { opacity: 0.9, "--hero-text-color": banner.headingColor || "#ffffff" },
// // // // //                   },
// // // // //                   banner.eyebrow
// // // // //                 )}
// // // // //                 {React.createElement(
// // // // //                   safeTag(banner.headingTag, "h1"),
// // // // //                   { className: "font-outfit fw-bold mb-3 hero-dynamic-text", style: { fontSize: 'clamp(2.5rem, 5vw, 4rem)', "--hero-text-color": banner.headingColor || "#ffffff" } },
// // // // //                   banner.heading
// // // // //                 )}
// // // // //                 <p className="font-poppins mx-auto" style={{ maxWidth: '600px', fontSize: `${banner.descriptionFontSize || 18}px`, color: banner.descriptionColor || "#ffffff" }}>
// // // // //                   {banner.description}
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </section>

// // // // //         {/* --- OVERLAPPING CONTENT SECTION --- */}
// // // // //         <section className="contact-overlap-container pb-5">
// // // // //           <div className="container">
// // // // //             <div className="row g-5">
              
// // // // //               {/* LEFT: Contact Information Grid */}
// // // // //               <div className="col-lg-7">
// // // // //                 <div className="row g-4">
// // // // //                   {(Array.isArray(cards) ? cards : []).map((card) => (
// // // // //                     <div className="col-md-6" key={card.id}>
// // // // //                       <div className="contact-info-card flex-column align-items-start gap-3">
// // // // //                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
// // // // //                         <div className="w-100">
// // // // //                           <h4 className="contact-card-title">{card.title}</h4>
// // // // //                           {card.rows.map((row, i) => row.label ? (
// // // // //                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
// // // // //                               <span className="contact-card-text small">{row.label}</span>
// // // // //                               {row.link ? (
// // // // //                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
// // // // //                                   {row.value}
// // // // //                                 </a>
// // // // //                               ) : (
// // // // //                                 <span className="fw-bold text-dark">{row.value}</span>
// // // // //                               )}
// // // // //                             </div>
// // // // //                           ) : (
// // // // //                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
// // // // //                           ))}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   ))}

// // // // //                   {/* Experience Centers Card (Full Width) */}
// // // // //                   <div className="col-md-12">
// // // // //                     <div className="contact-info-card flex-column align-items-start gap-3">
// // // // //                       <div className="d-flex align-items-center gap-3 w-100 border-bottom pb-3">
// // // // //                          <div className="contact-icon-wrapper">
// // // // //                            <RenderIcon name={experienceCenters.icon} />
// // // // //                          </div>
// // // // //                          <h4 className="contact-card-title mb-0 fs-4">{experienceCenters.heading}</h4>
// // // // //                       </div>

// // // // //                       <div className="row g-4 w-100 mx-0 pt-2">
// // // // //                         {experienceCenters.centers.map((center) => (
// // // // //                           <div className="col-md-6" key={center.id}>
// // // // //                             <h6 className="font-outfit fw-bold mb-1" style={{color: '#ff914d', fontSize: '15px'}}>
// // // // //                               {center.heading}
// // // // //                             </h6>
// // // // //                             <p className="contact-card-text small">
// // // // //                               {center.address}
// // // // //                             </p>
// // // // //                           </div>
// // // // //                         ))}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* RIGHT: Contact Form Component */}
// // // // //               <div className="col-lg-5">
// // // // //                 <div className="form-wrapper-card h-100 sticky-lg-top" style={{top: '100px', zIndex: '5'}}>
// // // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 text-center">Send a Message</h3>
// // // // //                   <ContactForm />
// // // // //                 </div>
// // // // //               </div>

// // // // //             </div>
// // // // //           </div>
// // // // //         </section>

// // // // //         {/* --- MAP SECTION --- */}
// // // // //         <div className="mt-5">
// // // // //           <MapSection locations={mapSection?.locations ?? []} heading={mapSection?.heading} headingTag={safeTag(mapSection?.headingTag, "h2")} />
// // // // //         </div>
        
// // // // //       </main>
// // // // //     </MainLayout>
// // // // //   );
// // // // // }



// // // // // import React, { cache } from "react";
// // // // // import MainLayout from "../layouts/MainLayout";
// // // // // import ContactForm from "./ContactForm";
// // // // // import MapSection from "../components/MapSection";
// // // // // import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// // // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // // import JsonLd from "../components/JsonLd";

// // // // // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // // // // const safeEyebrowTag = (t) => (t === "span" || TAGS.includes(t) ? t : "span");

// // // // // const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// // // // // const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// // // // // const DEFAULT_CONTACT_CONTENT = {
// // // // //   banner: {
// // // // //     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
// // // // //     eyebrow: "Get in Touch",
// // // // //     eyebrowTag: "span",
// // // // //     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
// // // // //     descriptionColor: "#ffffff", descriptionFontSize: 18,
// // // // //     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
// // // // //   },
// // // // //   cards: [
// // // // //     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
// // // // //       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
// // // // //       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
// // // // //     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
// // // // //       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
// // // // //       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
// // // // //     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
// // // // //       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
// // // // //     { id: "4", icon: "FaTools", title: "Workshop", rows: [
// // // // //       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
// // // // //   ],
// // // // //   experienceCenters: {
// // // // //     heading: "Experience Centers", icon: "FaStore",
// // // // //     centers: [
// // // // //       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
// // // // //       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
// // // // //       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
// // // // //     ],
// // // // //   },
// // // // //   mapSection: {
// // // // //     heading: "Find Us Here",
// // // // //     locations: [],
// // // // //   },
// // // // // };

// // // // // export const revalidate = 60; 

// // // // // const getBaseUrl = () => {
// // // // //   return process.env.NODE_ENV === "development"
// // // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;
// // // // // };

// // // // // const getSeoData = cache(async function getSeoData() {
// // // // //   try {
// // // // //     const baseURL = getBaseUrl();
// // // // //     const res = await fetch(
// // // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
// // // // //       { next: { revalidate: 60 } }
// // // // //     );
// // // // //     if (!res.ok) return null;
// // // // //     return await res.json();
// // // // //   } catch (err) {
// // // // //     console.error("SEO Fetch Error:", err);
// // // // //     return null;
// // // // //   }
// // // // // });

// // // // // const getContactPageContent = cache(async function getContactPageContent() {
// // // // //   try {
// // // // //     const baseURL = getBaseUrl();
// // // // //     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
// // // // //     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
// // // // //     const data = await res.json();
// // // // //     const row = Array.isArray(data) ? data[0] : data;
// // // // //     let parsed = row?.json_content;
// // // // //     if (typeof parsed === "string") parsed = JSON.parse(parsed);
// // // // //     return parsed && typeof parsed === "object"
// // // // //       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
// // // // //       : DEFAULT_CONTACT_CONTENT;
// // // // //   } catch (err) {
// // // // //     console.error("Contact CMS Fetch Error:", err);
// // // // //     return DEFAULT_CONTACT_CONTENT;
// // // // //   }
// // // // // });

// // // // // export async function generateMetadata() {
// // // // //   const seo = await getSeoData();

// // // // //   const title =
// // // // //     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
// // // // //   const description =
// // // // //     seo?.meta_description ||
// // // // //     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

// // // // //   const ogTitle = seo?.og_title || title;
// // // // //   const ogDescription = seo?.og_description || description;

// // // // //   const canonical = getCanonicalUrl({
// // // // //     canonicalUrl: seo?.canonical_url,
// // // // //     fallbackPath: "/contact",
// // // // //   });
// // // // //   const { index, follow } = seo
// // // // //     ? getRobotsDirectives(seo)
// // // // //     : { index: true, follow: true };

// // // // //   return {
// // // // //     title,
// // // // //     description,
// // // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // // //     alternates: { canonical },
// // // // //     robots: { index, follow },
// // // // //     openGraph: {
// // // // //       title: ogTitle,
// // // // //       description: ogDescription,
// // // // //       url: canonical,
// // // // //       type: "website",
// // // // //       images: seo?.og_image
// // // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // // //     },
// // // // //   };
// // // // // }

// // // // // export default async function Contact() {
// // // // //   // These requests are independent; run them concurrently to reduce server wait time.
// // // // //   const [seo, contactContent] = await Promise.all([
// // // // //     getSeoData(),
// // // // //     getContactPageContent(),
// // // // //   ]);

// // // // //   const {
// // // // //     banner = DEFAULT_CONTACT_CONTENT.banner,
// // // // //     cards = DEFAULT_CONTACT_CONTENT.cards,
// // // // //     experienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
// // // // //     mapSection = DEFAULT_CONTACT_CONTENT.mapSection,
// // // // //   } = contactContent;

// // // // //   return (
// // // // //     <MainLayout>
// // // // //       <JsonLd data={seo?.custom_schema} />
// // // // //       <style dangerouslySetInnerHTML={{__html: `
// // // // //         .contact-page-main .contact-hero {
// // // // //           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
// // // // //           padding: 100px 0 160px; 
// // // // //           position: relative;
// // // // //         }
// // // // //         .contact-page-main .contact-hero::after {
// // // // //           content: '';
// // // // //           position: absolute;
// // // // //           bottom: 0;
// // // // //           left: 0;
// // // // //           right: 0;
// // // // //           height: 100px;
// // // // //           background: linear-gradient(to top, #f8f9fa, transparent);
// // // // //         }
// // // // //         .contact-page-main .contact-overlap-container {
// // // // //           margin-top: -100px;
// // // // //           position: relative;
// // // // //           z-index: 10;
// // // // //         }
// // // // //         .contact-page-main .contact-info-card {
// // // // //           background: #ffffff;
// // // // //           padding: 30px;
// // // // //           border-radius: 16px;
// // // // //           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
// // // // //           border: 1px solid rgba(0,0,0,0.03);
// // // // //           height: 100%;
// // // // //           transition: all 0.3s ease;
// // // // //           display: flex;
// // // // //           align-items: flex-start;
// // // // //           gap: 20px;
// // // // //         }
// // // // //         .contact-page-main .contact-info-card:hover {
// // // // //           transform: translateY(-5px);
// // // // //           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
// // // // //           border-color: #ff914d;
// // // // //         }
// // // // //         .contact-page-main .contact-icon-wrapper {
// // // // //           width: 55px;
// // // // //           height: 55px;
// // // // //           min-width: 55px;
// // // // //           background: #fff4ed;
// // // // //           color: #ff914d;
// // // // //           border-radius: 50%;
// // // // //           display: flex;
// // // // //           align-items: center;
// // // // //           justify-content: center;
// // // // //           font-size: 22px;
// // // // //         }
// // // // //         .contact-page-main .contact-card-title {
// // // // //           font-family: var(--font-outfit), sans-serif;
// // // // //           font-weight: 700;
// // // // //           font-size: 1.1rem;
// // // // //           color: #0f172a;
// // // // //           margin-bottom: 8px;
// // // // //         }
// // // // //         .contact-page-main .contact-card-text {
// // // // //           font-family: var(--font-poppins), sans-serif;
// // // // //           font-size: 0.95rem;
// // // // //           color: #475569;
// // // // //           margin-bottom: 0;
// // // // //           line-height: 1.6;
// // // // //         }
// // // // //         .contact-page-main .contact-card-link {
// // // // //           color: #475569;
// // // // //           text-decoration: none;
// // // // //           transition: 0.3s;
// // // // //         }
// // // // //         .contact-page-main .contact-card-link:hover {
// // // // //           color: #ff914d;
// // // // //         }
// // // // //         .contact-page-main .form-wrapper-card {
// // // // //           background: #ffffff;
// // // // //           padding: 40px;
// // // // //           border-radius: 20px;
// // // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // // //           border: 1px solid rgba(0,0,0,0.02);
// // // // //         }
// // // // //         .contact-page-main .contact-hero .hero-eyebrow {
// // // // //           display: inline;
// // // // //           margin: 0;
// // // // //           line-height: inherit;
// // // // //           font-size: inherit;
// // // // //           font-weight: inherit !important;
// // // // //         }
// // // // //         .contact-page-main .hero-dynamic-text {
// // // // //           color: var(--hero-text-color) !important;
// // // // //         }
// // // // //         .contact-page-main {
// // // // //           overflow-x: clip;
// // // // //           max-width: 100%;
// // // // //         }

// // // // //         /* Keep the same desktop design while reducing excess vertical space on phones. */
// // // // //         @media (max-width: 767.98px) {
// // // // //           .contact-page-main .contact-hero {
// // // // //             padding: 56px 0 96px;
// // // // //           }
// // // // //           .contact-page-main .contact-overlap-container {
// // // // //             margin-top: -64px;
// // // // //           }
// // // // //           .contact-page-main .contact-info-card {
// // // // //             padding: 22px;
// // // // //           }
// // // // //           .contact-page-main .form-wrapper-card {
// // // // //             padding: 22px;
// // // // //             border-radius: 16px;
// // // // //           }
// // // // //           .contact-page-main .row.g-5 {
// // // // //             --bs-gutter-y: 2rem;
// // // // //           }
// // // // //         }
// // // // //       `}} />

// // // // //       <main className="contact-page-main bg-light pb-0 overflow-hidden">
        
// // // // //         {/* --- PREMIUM HERO SECTION --- */}
// // // // //         <section className="contact-hero text-center text-lg-start"
// // // // //           style={{ background: `linear-gradient(135deg, ${banner?.bgColorStart || "#0f172a"} 0%, ${banner?.bgColorEnd || "#1e293b"} 100%)` }}>
// // // // //           <div className="container">
// // // // //             <div className="row align-items-center">
// // // // //               <div className="col-lg-8 mx-auto text-center">
// // // // //                 {React.createElement(
// // // // //                   safeEyebrowTag(banner.eyebrowTag),
// // // // //                   {
// // // // //                     className: `hero-dynamic-text${safeEyebrowTag(banner.eyebrowTag) !== "span" ? " hero-eyebrow" : ""}`,
// // // // //                     style: { opacity: 0.9, "--hero-text-color": banner.headingColor || "#ffffff" },
// // // // //                   },
// // // // //                   banner.eyebrow
// // // // //                 )}
// // // // //                 {React.createElement(
// // // // //                   safeTag(banner.headingTag, "h1"),
// // // // //                   { className: "font-outfit fw-bold mb-3 hero-dynamic-text", style: { fontSize: 'clamp(2.5rem, 5vw, 4rem)', "--hero-text-color": banner.headingColor || "#ffffff" } },
// // // // //                   banner.heading
// // // // //                 )}
// // // // //                 <p className="font-poppins mx-auto" style={{ maxWidth: '600px', fontSize: `${banner.descriptionFontSize || 18}px`, color: banner.descriptionColor || "#ffffff" }}>
// // // // //                   {banner.description}
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </section>

// // // // //         {/* --- OVERLAPPING CONTENT SECTION --- */}
// // // // //         <section className="contact-overlap-container pb-5">
// // // // //           <div className="container">
// // // // //             <div className="row g-5">
              
// // // // //               {/* LEFT: Contact Information Grid */}
// // // // //               <div className="col-lg-7">
// // // // //                 <div className="row g-4">
// // // // //                   {(Array.isArray(cards) ? cards : []).map((card) => (
// // // // //                     <div className="col-md-6" key={card.id}>
// // // // //                       <div className="contact-info-card flex-column align-items-start gap-3">
// // // // //                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
// // // // //                         <div className="w-100">
// // // // //                           <h4 className="contact-card-title">{card.title}</h4>
// // // // //                           {card.rows.map((row, i) => row.label ? (
// // // // //                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
// // // // //                               <span className="contact-card-text small">{row.label}</span>
// // // // //                               {row.link ? (
// // // // //                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
// // // // //                                   {row.value}
// // // // //                                 </a>
// // // // //                               ) : (
// // // // //                                 <span className="fw-bold text-dark">{row.value}</span>
// // // // //                               )}
// // // // //                             </div>
// // // // //                           ) : (
// // // // //                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
// // // // //                           ))}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   ))}

// // // // //                   {/* Experience Centers Card (Full Width) */}
// // // // //                   <div className="col-md-12">
// // // // //                     <div className="contact-info-card flex-column align-items-start gap-3">
// // // // //                       <div className="d-flex align-items-center gap-3 w-100 border-bottom pb-3">
// // // // //                          <div className="contact-icon-wrapper">
// // // // //                            <RenderIcon name={experienceCenters.icon} />
// // // // //                          </div>
// // // // //                          <h4 className="contact-card-title mb-0 fs-4">{experienceCenters.heading}</h4>
// // // // //                       </div>

// // // // //                       <div className="row g-4 w-100 mx-0 pt-2">
// // // // //                         {experienceCenters.centers.map((center) => (
// // // // //                           <div className="col-md-6" key={center.id}>
// // // // //                             <h6 className="font-outfit fw-bold mb-1" style={{color: '#ff914d', fontSize: '15px'}}>
// // // // //                               {center.heading}
// // // // //                             </h6>
// // // // //                             <p className="contact-card-text small">
// // // // //                               {center.address}
// // // // //                             </p>
// // // // //                           </div>
// // // // //                         ))}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* RIGHT: Contact Form Component */}
// // // // //               <div className="col-lg-5">
// // // // //                 <div className="form-wrapper-card h-100 sticky-lg-top" style={{top: '100px', zIndex: '5'}}>
// // // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 text-center">Send a Message</h3>
// // // // //                   <ContactForm />
// // // // //                 </div>
// // // // //               </div>

// // // // //             </div>
// // // // //           </div>
// // // // //         </section>

// // // // //         {/* --- MAP SECTION --- */}
// // // // //         <div className="mt-5">
// // // // //           <MapSection locations={mapSection?.locations ?? []} heading={mapSection?.heading} headingTag={safeTag(mapSection?.headingTag, "h2")} />
// // // // //         </div>
        
// // // // //       </main>
// // // // //     </MainLayout>
// // // // //   );
// // // // // }



// // // // import React, { cache } from "react";
// // // // import MainLayout from "../layouts/MainLayout";
// // // // import ContactForm from "./ContactForm";
// // // // import MapSection from "../components/MapSection";
// // // // import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// // // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // // import JsonLd from "../components/JsonLd";
// // // // // Task 33: Global Site Settings (contact details)
// // // // import { getGlobalContact } from "@/utils/globalContactServer";
// // // // import { toTelHref } from "@/utils/globalContact";

// // // // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // // // const safeEyebrowTag = (t) => (t === "span" || TAGS.includes(t) ? t : "span");

// // // // const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// // // // const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// // // // const DEFAULT_CONTACT_CONTENT = {
// // // //   banner: {
// // // //     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
// // // //     eyebrow: "Get in Touch",
// // // //     eyebrowTag: "span",
// // // //     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
// // // //     descriptionColor: "#ffffff", descriptionFontSize: 18,
// // // //     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
// // // //   },
// // // //   cards: [
// // // //     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
// // // //       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
// // // //       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
// // // //     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
// // // //       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
// // // //       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
// // // //     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
// // // //       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
// // // //     { id: "4", icon: "FaTools", title: "Workshop", rows: [
// // // //       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
// // // //   ],
// // // //   experienceCenters: {
// // // //     heading: "Experience Centers", icon: "FaStore",
// // // //     centers: [
// // // //       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
// // // //       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
// // // //       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
// // // //     ],
// // // //   },
// // // //   mapSection: {
// // // //     heading: "Find Us Here",
// // // //     locations: [],
// // // //   },
// // // // };

// // // // export const revalidate = 60; 

// // // // const getBaseUrl = () => {
// // // //   return process.env.NODE_ENV === "development"
// // // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // // //     : process.env.NEXT_PUBLIC_API_BASE_URL;
// // // // };

// // // // const getSeoData = cache(async function getSeoData() {
// // // //   try {
// // // //     const baseURL = getBaseUrl();
// // // //     const res = await fetch(
// // // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
// // // //       { next: { revalidate: 60 } }
// // // //     );
// // // //     if (!res.ok) return null;
// // // //     return await res.json();
// // // //   } catch (err) {
// // // //     console.error("SEO Fetch Error:", err);
// // // //     return null;
// // // //   }
// // // // });

// // // // const getContactPageContent = cache(async function getContactPageContent() {
// // // //   try {
// // // //     const baseURL = getBaseUrl();
// // // //     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
// // // //     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
// // // //     const data = await res.json();
// // // //     const row = Array.isArray(data) ? data[0] : data;
// // // //     let parsed = row?.json_content;
// // // //     if (typeof parsed === "string") parsed = JSON.parse(parsed);
// // // //     return parsed && typeof parsed === "object"
// // // //       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
// // // //       : DEFAULT_CONTACT_CONTENT;
// // // //   } catch (err) {
// // // //     console.error("Contact CMS Fetch Error:", err);
// // // //     return DEFAULT_CONTACT_CONTENT;
// // // //   }
// // // // });

// // // // export async function generateMetadata() {
// // // //   const seo = await getSeoData();

// // // //   const title =
// // // //     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
// // // //   const description =
// // // //     seo?.meta_description ||
// // // //     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

// // // //   const ogTitle = seo?.og_title || title;
// // // //   const ogDescription = seo?.og_description || description;

// // // //   const canonical = getCanonicalUrl({
// // // //     canonicalUrl: seo?.canonical_url,
// // // //     fallbackPath: "/contact",
// // // //   });
// // // //   const { index, follow } = seo
// // // //     ? getRobotsDirectives(seo)
// // // //     : { index: true, follow: true };

// // // //   return {
// // // //     title,
// // // //     description,
// // // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // // //     alternates: { canonical },
// // // //     robots: { index, follow },
// // // //     openGraph: {
// // // //       title: ogTitle,
// // // //       description: ogDescription,
// // // //       url: canonical,
// // // //       type: "website",
// // // //       images: seo?.og_image
// // // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // // //         : [{ url: "/images/new_hc_logo.png" }],
// // // //     },
// // // //   };
// // // // }

// // // // export default async function Contact() {
// // // //   // These requests are independent; run them concurrently to reduce server wait time.
// // // //   const [seo, contactContent, globalContact] = await Promise.all([
// // // //     getSeoData(),
// // // //     getContactPageContent(),
// // // //     getGlobalContact(),
// // // //   ]);

// // // //   const {
// // // //     banner = DEFAULT_CONTACT_CONTENT.banner,
// // // //     cards: cmsCards = DEFAULT_CONTACT_CONTENT.cards,
// // // //     experienceCenters: cmsExperienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
// // // //     mapSection = DEFAULT_CONTACT_CONTENT.mapSection,
// // // //   } = contactContent;

// // // //   // Task 33: when "Contact page" is switched on in CMS > Global Site Settings, the Call / Email /
// // // //   // Office / Workshop cards and the Experience Centers use the global details. Card titles, icons
// // // //   // and row labels from the Contact CMS are kept; otherwise everything renders exactly as before.
// // // //   const useGlobal = globalContact.sync.contact_page;
// // // //   const rowsWith = (card, values) => values.filter((v) => v.value).map((v, i) => ({
// // // //     label: card.rows?.[i]?.label ?? v.label, value: v.value, link: v.link,
// // // //   }));
// // // //   const gcOffice = (i) => globalContact.offices[i];
// // // //   const cards = !useGlobal ? cmsCards : cmsCards.map((card) => {
// // // //     if (card.icon === "FaPhoneAlt") return { ...card, rows: rowsWith(card, [
// // // //       { label: "General Inquiry", value: globalContact.phone, link: toTelHref(globalContact.phone) },
// // // //       { label: "Toll Free", value: globalContact.toll_free, link: toTelHref(globalContact.toll_free) },
// // // //     ]) };
// // // //     if (card.icon === "FaEnvelope") return { ...card, rows: rowsWith(card, [
// // // //       { label: "General Info", value: globalContact.email, link: `mailto:${globalContact.email}` },
// // // //       { label: "Customer Care", value: globalContact.care_email, link: globalContact.care_email ? `mailto:${globalContact.care_email}` : "" },
// // // //     ]) };
// // // //     if (card.icon === "FaBuilding" && gcOffice(0)) return { ...card, rows: [{ label: "", value: gcOffice(0).address, link: "" }] };
// // // //     if (card.icon === "FaTools" && gcOffice(1)) return { ...card, rows: [{ label: "", value: gcOffice(1).address, link: "" }] };
// // // //     return card;
// // // //   });
// // // //   const experienceCenters = !useGlobal ? cmsExperienceCenters : {
// // // //     ...cmsExperienceCenters,
// // // //     centers: globalContact.experience_centers.map((c, i) => ({ id: `gc-${i}`, heading: c.name, address: c.address })),
// // // //   };

// // // //   return (
// // // //     <MainLayout>
// // // //       <JsonLd data={seo?.custom_schema} />
// // // //       <style dangerouslySetInnerHTML={{__html: `
// // // //         .contact-page-main .contact-hero {
// // // //           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
// // // //           padding: 100px 0 160px; 
// // // //           position: relative;
// // // //         }
// // // //         .contact-page-main .contact-hero::after {
// // // //           content: '';
// // // //           position: absolute;
// // // //           bottom: 0;
// // // //           left: 0;
// // // //           right: 0;
// // // //           height: 100px;
// // // //           background: linear-gradient(to top, #f8f9fa, transparent);
// // // //         }
// // // //         .contact-page-main .contact-overlap-container {
// // // //           margin-top: -100px;
// // // //           position: relative;
// // // //           z-index: 10;
// // // //         }
// // // //         .contact-page-main .contact-info-card {
// // // //           background: #ffffff;
// // // //           padding: 30px;
// // // //           border-radius: 16px;
// // // //           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
// // // //           border: 1px solid rgba(0,0,0,0.03);
// // // //           height: 100%;
// // // //           transition: all 0.3s ease;
// // // //           display: flex;
// // // //           align-items: flex-start;
// // // //           gap: 20px;
// // // //         }
// // // //         .contact-page-main .contact-info-card:hover {
// // // //           transform: translateY(-5px);
// // // //           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
// // // //           border-color: #ff914d;
// // // //         }
// // // //         .contact-page-main .contact-icon-wrapper {
// // // //           width: 55px;
// // // //           height: 55px;
// // // //           min-width: 55px;
// // // //           background: #fff4ed;
// // // //           color: #ff914d;
// // // //           border-radius: 50%;
// // // //           display: flex;
// // // //           align-items: center;
// // // //           justify-content: center;
// // // //           font-size: 22px;
// // // //         }
// // // //         .contact-page-main .contact-card-title {
// // // //           font-family: var(--dynamic-heading-font), sans-serif;
// // // //           font-weight: 700;
// // // //           font-size: 1.1rem;
// // // //           color: #0f172a;
// // // //           margin-bottom: 8px;
// // // //         }
// // // //         .contact-page-main .contact-card-text {
// // // //           font-family: var(--dynamic-paragraph-font), sans-serif;
// // // //           font-size: 0.95rem;
// // // //           color: #475569;
// // // //           margin-bottom: 0;
// // // //           line-height: 1.6;
// // // //         }
// // // //         .contact-page-main .contact-card-link {
// // // //           color: #475569;
// // // //           text-decoration: none;
// // // //           transition: 0.3s;
// // // //         }
// // // //         .contact-page-main .contact-card-link:hover {
// // // //           color: #ff914d;
// // // //         }
// // // //         .contact-page-main .form-wrapper-card {
// // // //           background: #ffffff;
// // // //           padding: 40px;
// // // //           border-radius: 20px;
// // // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // // //           border: 1px solid rgba(0,0,0,0.02);
// // // //         }
// // // //         .contact-page-main .contact-hero .hero-eyebrow {
// // // //           display: inline;
// // // //           margin: 0;
// // // //           line-height: inherit;
// // // //           font-size: inherit;
// // // //           font-weight: inherit !important;
// // // //         }
// // // //         .contact-page-main .hero-dynamic-text {
// // // //           color: var(--hero-text-color) !important;
// // // //         }
// // // //         .contact-page-main {
// // // //           overflow-x: clip;
// // // //           max-width: 100%;
// // // //         }

// // // //         /* Keep the same desktop design while reducing excess vertical space on phones. */
// // // //         @media (max-width: 767.98px) {
// // // //           .contact-page-main .contact-hero {
// // // //             padding: 56px 0 96px;
// // // //           }
// // // //           .contact-page-main .contact-overlap-container {
// // // //             margin-top: -64px;
// // // //           }
// // // //           .contact-page-main .contact-info-card {
// // // //             padding: 22px;
// // // //           }
// // // //           .contact-page-main .form-wrapper-card {
// // // //             padding: 22px;
// // // //             border-radius: 16px;
// // // //           }
// // // //           .contact-page-main .row.g-5 {
// // // //             --bs-gutter-y: 2rem;
// // // //           }
// // // //         }
// // // //       `}} />

// // // //       <main className="contact-page-main bg-light pb-0 overflow-hidden">
        
// // // //         {/* --- PREMIUM HERO SECTION --- */}
// // // //         <section className="contact-hero text-center text-lg-start"
// // // //           style={{ background: `linear-gradient(135deg, ${banner?.bgColorStart || "#0f172a"} 0%, ${banner?.bgColorEnd || "#1e293b"} 100%)` }}>
// // // //           <div className="container">
// // // //             <div className="row align-items-center">
// // // //               <div className="col-lg-8 mx-auto text-center">
// // // //                 {React.createElement(
// // // //                   safeEyebrowTag(banner.eyebrowTag),
// // // //                   {
// // // //                     className: `hero-dynamic-text${safeEyebrowTag(banner.eyebrowTag) !== "span" ? " hero-eyebrow" : ""}`,
// // // //                     style: { opacity: 0.9, "--hero-text-color": banner.headingColor || "#ffffff" },
// // // //                   },
// // // //                   banner.eyebrow
// // // //                 )}
// // // //                 {React.createElement(
// // // //                   safeTag(banner.headingTag, "h1"),
// // // //                   { className: "font-outfit fw-bold mb-3 hero-dynamic-text", style: { fontSize: 'clamp(2.5rem, 5vw, 4rem)', "--hero-text-color": banner.headingColor || "#ffffff" } },
// // // //                   banner.heading
// // // //                 )}
// // // //                 <p className="font-poppins mx-auto" style={{ maxWidth: '600px', fontSize: `${banner.descriptionFontSize || 18}px`, color: banner.descriptionColor || "#ffffff" }}>
// // // //                   {banner.description}
// // // //                 </p>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </section>

// // // //         {/* --- OVERLAPPING CONTENT SECTION --- */}
// // // //         <section className="contact-overlap-container pb-5">
// // // //           <div className="container">
// // // //             <div className="row g-5">
              
// // // //               {/* LEFT: Contact Information Grid */}
// // // //               <div className="col-lg-7">
// // // //                 <div className="row g-4">
// // // //                   {(Array.isArray(cards) ? cards : []).map((card) => (
// // // //                     <div className="col-md-6" key={card.id}>
// // // //                       <div className="contact-info-card flex-column align-items-start gap-3">
// // // //                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
// // // //                         <div className="w-100">
// // // //                           <h4 className="contact-card-title">{card.title}</h4>
// // // //                           {card.rows.map((row, i) => row.label ? (
// // // //                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
// // // //                               <span className="contact-card-text small">{row.label}</span>
// // // //                               {row.link ? (
// // // //                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
// // // //                                   {row.value}
// // // //                                 </a>
// // // //                               ) : (
// // // //                                 <span className="fw-bold text-dark">{row.value}</span>
// // // //                               )}
// // // //                             </div>
// // // //                           ) : (
// // // //                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
// // // //                           ))}
// // // //                         </div>
// // // //                       </div>
// // // //                     </div>
// // // //                   ))}

// // // //                   {/* Experience Centers Card (Full Width) */}
// // // //                   <div className="col-md-12">
// // // //                     <div className="contact-info-card flex-column align-items-start gap-3">
// // // //                       <div className="d-flex align-items-center gap-3 w-100 border-bottom pb-3">
// // // //                          <div className="contact-icon-wrapper">
// // // //                            <RenderIcon name={experienceCenters.icon} />
// // // //                          </div>
// // // //                          <h4 className="contact-card-title mb-0 fs-4">{experienceCenters.heading}</h4>
// // // //                       </div>

// // // //                       <div className="row g-4 w-100 mx-0 pt-2">
// // // //                         {experienceCenters.centers.map((center) => (
// // // //                           <div className="col-md-6" key={center.id}>
// // // //                             <h6 className="font-outfit fw-bold mb-1" style={{color: '#ff914d', fontSize: '15px'}}>
// // // //                               {center.heading}
// // // //                             </h6>
// // // //                             <p className="contact-card-text small">
// // // //                               {center.address}
// // // //                             </p>
// // // //                           </div>
// // // //                         ))}
// // // //                       </div>
// // // //                     </div>
// // // //                   </div>

// // // //                 </div>
// // // //               </div>

// // // //               {/* RIGHT: Contact Form Component */}
// // // //               <div className="col-lg-5">
// // // //                 <div className="form-wrapper-card h-100 sticky-lg-top" style={{top: '100px', zIndex: '5'}}>
// // // //                   <h3 className="font-outfit fw-bold text-dark mb-4 text-center">Send a Message</h3>
// // // //                   <ContactForm />
// // // //                 </div>
// // // //               </div>

// // // //             </div>
// // // //           </div>
// // // //         </section>

// // // //         {/* --- MAP SECTION --- */}
// // // //         <div className="mt-5">
// // // //           <MapSection locations={mapSection?.locations ?? []} heading={mapSection?.heading} headingTag={safeTag(mapSection?.headingTag, "h2")} />
// // // //         </div>
        
// // // //       </main>
// // // //     </MainLayout>
// // // //   );
// // // // }



// // // import React, { cache } from "react";
// // // import MainLayout from "../layouts/MainLayout";
// // // import ContactForm from "./ContactForm";
// // // import MapSection from "../components/MapSection";
// // // import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// // // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // // import JsonLd from "../components/JsonLd";
// // // // Task 33: Global Site Settings (contact details)
// // // import { getGlobalContact } from "@/utils/globalContactServer";
// // // import { toTelHref } from "@/utils/globalContact";

// // // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // // const safeEyebrowTag = (t) => (t === "span" || TAGS.includes(t) ? t : "span");

// // // const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// // // const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// // // const DEFAULT_CONTACT_CONTENT = {
// // //   banner: {
// // //     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
// // //     eyebrow: "Get in Touch",
// // //     eyebrowTag: "span",
// // //     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
// // //     descriptionColor: "#ffffff", descriptionFontSize: 18,
// // //     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
// // //   },
// // //   cards: [
// // //     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
// // //       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
// // //       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
// // //     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
// // //       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
// // //       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
// // //     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
// // //       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
// // //     { id: "4", icon: "FaTools", title: "Workshop", rows: [
// // //       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
// // //   ],
// // //   experienceCenters: {
// // //     heading: "Experience Centers", icon: "FaStore",
// // //     centers: [
// // //       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
// // //       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
// // //       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
// // //     ],
// // //   },
// // //   mapSection: {
// // //     heading: "Find Us Here",
// // //     locations: [],
// // //   },
// // // };

// // // export const revalidate = 60; 

// // // const getBaseUrl = () => {
// // //   return process.env.NODE_ENV === "development"
// // //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// // //     : process.env.NEXT_PUBLIC_API_BASE_URL;
// // // };

// // // const getSeoData = cache(async function getSeoData() {
// // //   try {
// // //     const baseURL = getBaseUrl();
// // //     const res = await fetch(
// // //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
// // //       { next: { revalidate: 60 } }
// // //     );
// // //     if (!res.ok) return null;
// // //     return await res.json();
// // //   } catch (err) {
// // //     console.error("SEO Fetch Error:", err);
// // //     return null;
// // //   }
// // // });

// // // const getContactPageContent = cache(async function getContactPageContent() {
// // //   try {
// // //     const baseURL = getBaseUrl();
// // //     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
// // //     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
// // //     const data = await res.json();
// // //     const row = Array.isArray(data) ? data[0] : data;
// // //     let parsed = row?.json_content;
// // //     if (typeof parsed === "string") parsed = JSON.parse(parsed);
// // //     return parsed && typeof parsed === "object"
// // //       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
// // //       : DEFAULT_CONTACT_CONTENT;
// // //   } catch (err) {
// // //     console.error("Contact CMS Fetch Error:", err);
// // //     return DEFAULT_CONTACT_CONTENT;
// // //   }
// // // });

// // // export async function generateMetadata() {
// // //   const seo = await getSeoData();

// // //   const title =
// // //     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
// // //   const description =
// // //     seo?.meta_description ||
// // //     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

// // //   const ogTitle = seo?.og_title || title;
// // //   const ogDescription = seo?.og_description || description;

// // //   const canonical = getCanonicalUrl({
// // //     canonicalUrl: seo?.canonical_url,
// // //     fallbackPath: "/contact",
// // //   });
// // //   const { index, follow } = seo
// // //     ? getRobotsDirectives(seo)
// // //     : { index: true, follow: true };

// // //   return {
// // //     title,
// // //     description,
// // //     ...(seo?.keywords && { keywords: seo.keywords }),
// // //     alternates: { canonical },
// // //     robots: { index, follow },
// // //     openGraph: {
// // //       title: ogTitle,
// // //       description: ogDescription,
// // //       url: canonical,
// // //       type: "website",
// // //       images: seo?.og_image
// // //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// // //         : [{ url: "/images/new_hc_logo.png" }],
// // //     },
// // //   };
// // // }

// // // export default async function Contact() {
// // //   // These requests are independent; run them concurrently to reduce server wait time.
// // //   const [seo, contactContent, globalContact] = await Promise.all([
// // //     getSeoData(),
// // //     getContactPageContent(),
// // //     getGlobalContact(),
// // //   ]);

// // //   const {
// // //     banner = DEFAULT_CONTACT_CONTENT.banner,
// // //     cards: cmsCards = DEFAULT_CONTACT_CONTENT.cards,
// // //     experienceCenters: cmsExperienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
// // //     mapSection = DEFAULT_CONTACT_CONTENT.mapSection,
// // //   } = contactContent;

// // //   // Task 33: when "Contact page" is switched on in CMS > Global Site Settings, the Call / Email /
// // //   // Office / Workshop cards and the Experience Centers use the global details. Card titles, icons
// // //   // and row labels from the Contact CMS are kept; otherwise everything renders exactly as before.
// // //   const useGlobal = globalContact.sync.contact_page;
// // //   const rowsWith = (card, values) => values.filter((v) => v.value).map((v, i) => ({
// // //     label: card.rows?.[i]?.label ?? v.label, value: v.value, link: v.link,
// // //   }));
// // //   const gcOffice = (i) => globalContact.offices[i];
// // //   const cards = !useGlobal ? cmsCards : cmsCards.map((card) => {
// // //     if (card.icon === "FaPhoneAlt") return { ...card, rows: rowsWith(card, [
// // //       { label: "General Inquiry", value: globalContact.phone, link: toTelHref(globalContact.phone) },
// // //       { label: "Toll Free", value: globalContact.toll_free, link: toTelHref(globalContact.toll_free) },
// // //     ]) };
// // //     if (card.icon === "FaEnvelope") return { ...card, rows: rowsWith(card, [
// // //       { label: "General Info", value: globalContact.email, link: `mailto:${globalContact.email}` },
// // //       { label: "Customer Care", value: globalContact.care_email, link: globalContact.care_email ? `mailto:${globalContact.care_email}` : "" },
// // //     ]) };
// // //     if (card.icon === "FaBuilding" && gcOffice(0)) return { ...card, rows: [{ label: "", value: gcOffice(0).address, link: "" }] };
// // //     if (card.icon === "FaTools" && gcOffice(1)) return { ...card, rows: [{ label: "", value: gcOffice(1).address, link: "" }] };
// // //     return card;
// // //   });
// // //   const experienceCenters = !useGlobal ? cmsExperienceCenters : {
// // //     ...cmsExperienceCenters,
// // //     centers: globalContact.experience_centers.map((c, i) => ({ id: `gc-${i}`, heading: c.name, address: c.address })),
// // //   };

// // //   return (
// // //     <MainLayout>
// // //       <JsonLd data={seo?.custom_schema} />
// // //       <style dangerouslySetInnerHTML={{__html: `
// // //         .contact-page-main .contact-hero {
// // //           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
// // //           padding: 100px 0 160px; 
// // //           position: relative;
// // //         }
// // //         .contact-page-main .contact-hero::after {
// // //           content: '';
// // //           position: absolute;
// // //           bottom: 0;
// // //           left: 0;
// // //           right: 0;
// // //           height: 100px;
// // //           background: linear-gradient(to top, #f8f9fa, transparent);
// // //         }
// // //         .contact-page-main .contact-overlap-container {
// // //           margin-top: -100px;
// // //           position: relative;
// // //           z-index: 10;
// // //         }
// // //         .contact-page-main .contact-info-card {
// // //           background: #ffffff;
// // //           padding: 30px;
// // //           border-radius: 16px;
// // //           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
// // //           border: 1px solid rgba(0,0,0,0.03);
// // //           height: 100%;
// // //           transition: all 0.3s ease;
// // //           display: flex;
// // //           align-items: flex-start;
// // //           gap: 20px;
// // //         }
// // //         .contact-page-main .contact-info-card:hover {
// // //           transform: translateY(-5px);
// // //           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
// // //           border-color: #ff914d;
// // //         }
// // //         .contact-page-main .contact-icon-wrapper {
// // //           width: 55px;
// // //           height: 55px;
// // //           min-width: 55px;
// // //           background: #fff4ed;
// // //           color: #ff914d;
// // //           border-radius: 50%;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           font-size: 22px;
// // //         }
// // //         .contact-page-main .contact-card-title {
// // //           font-family: var(--dynamic-heading-font), sans-serif;
// // //           font-weight: 700;
// // //           font-size: 1.1rem;
// // //           color: #0f172a;
// // //           margin-bottom: 8px;
// // //         }
// // //         .contact-page-main .contact-card-text {
// // //           font-family: var(--dynamic-paragraph-font), sans-serif;
// // //           font-size: 0.95rem;
// // //           color: #475569;
// // //           margin-bottom: 0;
// // //           line-height: 1.6;
// // //         }
// // //         .contact-page-main .contact-card-link {
// // //           color: #475569;
// // //           text-decoration: none;
// // //           transition: 0.3s;
// // //         }
// // //         .contact-page-main .contact-card-link:hover {
// // //           color: #ff914d;
// // //         }
// // //         /* MOB-02: phone and email links are full-width 44px tap rows on phones / tablets */
// // //         @media (max-width: 991.98px) {
// // //           .contact-page-main .contact-card-link {
// // //             display: inline-flex; align-items: center; justify-content: flex-end;
// // //             flex: 1; min-height: 44px; padding-left: 12px;
// // //           }
// // //         }
// // //         .contact-page-main .form-wrapper-card {
// // //           background: #ffffff;
// // //           padding: 40px;
// // //           border-radius: 20px;
// // //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// // //           border: 1px solid rgba(0,0,0,0.02);
// // //         }
// // //         .contact-page-main .contact-hero .hero-eyebrow {
// // //           display: inline;
// // //           margin: 0;
// // //           line-height: inherit;
// // //           font-size: inherit;
// // //           font-weight: inherit !important;
// // //         }
// // //         .contact-page-main .hero-dynamic-text {
// // //           color: var(--hero-text-color) !important;
// // //         }
// // //         .contact-page-main {
// // //           overflow-x: clip;
// // //           max-width: 100%;
// // //         }

// // //         /* Keep the same desktop design while reducing excess vertical space on phones. */
// // //         @media (max-width: 767.98px) {
// // //           .contact-page-main .contact-hero {
// // //             padding: 56px 0 96px;
// // //           }
// // //           .contact-page-main .contact-overlap-container {
// // //             margin-top: -64px;
// // //           }
// // //           .contact-page-main .contact-info-card {
// // //             padding: 22px;
// // //           }
// // //           .contact-page-main .form-wrapper-card {
// // //             padding: 22px;
// // //             border-radius: 16px;
// // //           }
// // //           .contact-page-main .row.g-5 {
// // //             --bs-gutter-y: 2rem;
// // //           }
// // //         }
// // //       `}} />

// // //       <main className="contact-page-main bg-light pb-0 overflow-hidden">
        
// // //         {/* --- PREMIUM HERO SECTION --- */}
// // //         <section className="contact-hero text-center text-lg-start"
// // //           style={{ background: `linear-gradient(135deg, ${banner?.bgColorStart || "#0f172a"} 0%, ${banner?.bgColorEnd || "#1e293b"} 100%)` }}>
// // //           <div className="container">
// // //             <div className="row align-items-center">
// // //               <div className="col-lg-8 mx-auto text-center">
// // //                 {React.createElement(
// // //                   safeEyebrowTag(banner.eyebrowTag),
// // //                   {
// // //                     className: `hero-dynamic-text${safeEyebrowTag(banner.eyebrowTag) !== "span" ? " hero-eyebrow" : ""}`,
// // //                     style: { opacity: 0.9, "--hero-text-color": banner.headingColor || "#ffffff" },
// // //                   },
// // //                   banner.eyebrow
// // //                 )}
// // //                 {React.createElement(
// // //                   safeTag(banner.headingTag, "h1"),
// // //                   { className: "font-outfit fw-bold mb-3 hero-dynamic-text", style: { fontSize: 'clamp(2.5rem, 5vw, 4rem)', "--hero-text-color": banner.headingColor || "#ffffff" } },
// // //                   banner.heading
// // //                 )}
// // //                 <p className="font-poppins mx-auto" style={{ maxWidth: '600px', fontSize: `${banner.descriptionFontSize || 18}px`, color: banner.descriptionColor || "#ffffff" }}>
// // //                   {banner.description}
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* --- OVERLAPPING CONTENT SECTION --- */}
// // //         <section className="contact-overlap-container pb-5">
// // //           <div className="container">
// // //             <div className="row g-5">
              
// // //               {/* LEFT: Contact Information Grid */}
// // //               <div className="col-lg-7">
// // //                 <div className="row g-4">
// // //                   {(Array.isArray(cards) ? cards : []).map((card) => (
// // //                     <div className="col-md-6" key={card.id}>
// // //                       <div className="contact-info-card flex-column align-items-start gap-3">
// // //                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
// // //                         <div className="w-100">
// // //                           <h4 className="contact-card-title">{card.title}</h4>
// // //                           {card.rows.map((row, i) => row.label ? (
// // //                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
// // //                               <span className="contact-card-text small">{row.label}</span>
// // //                               {row.link ? (
// // //                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
// // //                                   {row.value}
// // //                                 </a>
// // //                               ) : (
// // //                                 <span className="fw-bold text-dark">{row.value}</span>
// // //                               )}
// // //                             </div>
// // //                           ) : (
// // //                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
// // //                           ))}
// // //                         </div>
// // //                       </div>
// // //                     </div>
// // //                   ))}

// // //                   {/* Experience Centers Card (Full Width) */}
// // //                   <div className="col-md-12">
// // //                     <div className="contact-info-card flex-column align-items-start gap-3">
// // //                       <div className="d-flex align-items-center gap-3 w-100 border-bottom pb-3">
// // //                          <div className="contact-icon-wrapper">
// // //                            <RenderIcon name={experienceCenters.icon} />
// // //                          </div>
// // //                          <h4 className="contact-card-title mb-0 fs-4">{experienceCenters.heading}</h4>
// // //                       </div>

// // //                       <div className="row g-4 w-100 mx-0 pt-2">
// // //                         {experienceCenters.centers.map((center) => (
// // //                           <div className="col-md-6" key={center.id}>
// // //                             <h6 className="font-outfit fw-bold mb-1" style={{color: '#ff914d', fontSize: '15px'}}>
// // //                               {center.heading}
// // //                             </h6>
// // //                             <p className="contact-card-text small">
// // //                               {center.address}
// // //                             </p>
// // //                           </div>
// // //                         ))}
// // //                       </div>
// // //                     </div>
// // //                   </div>

// // //                 </div>
// // //               </div>

// // //               {/* RIGHT: Contact Form Component */}
// // //               <div className="col-lg-5">
// // //                 <div className="form-wrapper-card h-100 sticky-lg-top" style={{top: '100px', zIndex: '5'}}>
// // //                   <h3 className="font-outfit fw-bold text-dark mb-4 text-center">Send a Message</h3>
// // //                   <ContactForm />
// // //                 </div>
// // //               </div>

// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* --- MAP SECTION --- */}
// // //         <div className="mt-5">
// // //           <MapSection locations={mapSection?.locations ?? []} heading={mapSection?.heading} headingTag={safeTag(mapSection?.headingTag, "h2")} />
// // //         </div>
        
// // //       </main>
// // //     </MainLayout>
// // //   );
// // // }



// // import React, { cache } from "react";
// // import MainLayout from "../layouts/MainLayout";
// // import ContactForm from "./ContactForm";
// // import MapSection from "../components/MapSection";
// // import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// // import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// // import JsonLd from "../components/JsonLd";
// // // Task 33: Global Site Settings (contact details)
// // import { getGlobalContact } from "@/utils/globalContactServer";
// // import { toTelHref } from "@/utils/globalContact";

// // const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
// // const safeTag = (t, fallback) => (TAGS.includes(t) ? t : fallback);
// // const safeEyebrowTag = (t) => (t === "span" || TAGS.includes(t) ? t : "span");

// // const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// // const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// // const DEFAULT_CONTACT_CONTENT = {
// //   banner: {
// //     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
// //     eyebrow: "Get in Touch",
// //     eyebrowTag: "span",
// //     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
// //     descriptionColor: "#ffffff", descriptionFontSize: 18,
// //     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
// //   },
// //   cards: [
// //     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
// //       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
// //       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
// //     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
// //       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
// //       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
// //     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
// //       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
// //     { id: "4", icon: "FaTools", title: "Workshop", rows: [
// //       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
// //   ],
// //   experienceCenters: {
// //     heading: "Experience Centers", icon: "FaStore",
// //     centers: [
// //       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
// //       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
// //       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
// //     ],
// //   },
// //   mapSection: {
// //     heading: "Find Us Here",
// //     locations: [],
// //   },
// // };

// // export const revalidate = 60; 

// // const getBaseUrl = () => {
// //   return process.env.NODE_ENV === "development"
// //     ? process.env.NEXT_PUBLIC_API_DEV_URL
// //     : process.env.NEXT_PUBLIC_API_BASE_URL;
// // };

// // const getSeoData = cache(async function getSeoData() {
// //   try {
// //     const baseURL = getBaseUrl();
// //     const res = await fetch(
// //       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
// //       { next: { revalidate: 60 } }
// //     );
// //     if (!res.ok) return null;
// //     return await res.json();
// //   } catch (err) {
// //     console.error("SEO Fetch Error:", err);
// //     return null;
// //   }
// // });

// // const getContactPageContent = cache(async function getContactPageContent() {
// //   try {
// //     const baseURL = getBaseUrl();
// //     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
// //     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
// //     const data = await res.json();
// //     const row = Array.isArray(data) ? data[0] : data;
// //     let parsed = row?.json_content;
// //     if (typeof parsed === "string") parsed = JSON.parse(parsed);
// //     return parsed && typeof parsed === "object"
// //       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
// //       : DEFAULT_CONTACT_CONTENT;
// //   } catch (err) {
// //     console.error("Contact CMS Fetch Error:", err);
// //     return DEFAULT_CONTACT_CONTENT;
// //   }
// // });

// // export async function generateMetadata() {
// //   const seo = await getSeoData();

// //   const title =
// //     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
// //   const description =
// //     seo?.meta_description ||
// //     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

// //   const ogTitle = seo?.og_title || title;
// //   const ogDescription = seo?.og_description || description;

// //   const canonical = getCanonicalUrl({
// //     canonicalUrl: seo?.canonical_url,
// //     fallbackPath: "/contact",
// //   });
// //   const { index, follow } = seo
// //     ? getRobotsDirectives(seo)
// //     : { index: true, follow: true };

// //   return {
// //     title,
// //     description,
// //     ...(seo?.keywords && { keywords: seo.keywords }),
// //     alternates: { canonical },
// //     robots: { index, follow },
// //     openGraph: {
// //       title: ogTitle,
// //       description: ogDescription,
// //       url: canonical,
// //       type: "website",
// //       images: seo?.og_image
// //         ? [{ url: seo.og_image, width: 1200, height: 630 }]
// //         : [{ url: "/images/new_hc_logo.png" }],
// //     },
// //   };
// // }

// // export default async function Contact() {
// //   // These requests are independent; run them concurrently to reduce server wait time.
// //   const [seo, contactContent, globalContact] = await Promise.all([
// //     getSeoData(),
// //     getContactPageContent(),
// //     getGlobalContact(),
// //   ]);

// //   const {
// //     banner = DEFAULT_CONTACT_CONTENT.banner,
// //     cards: cmsCards = DEFAULT_CONTACT_CONTENT.cards,
// //     experienceCenters: cmsExperienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
// //     mapSection = DEFAULT_CONTACT_CONTENT.mapSection,
// //   } = contactContent;

// //   // Task 33: when "Contact page" is switched on in CMS > Global Site Settings, the Call / Email /
// //   // Office / Workshop cards and the Experience Centers use the global details. Card titles, icons
// //   // and row labels from the Contact CMS are kept; otherwise everything renders exactly as before.
// //   const useGlobal = globalContact.sync.contact_page;
// //   const rowsWith = (card, values) => values.filter((v) => v.value).map((v, i) => ({
// //     label: card.rows?.[i]?.label ?? v.label, value: v.value, link: v.link,
// //   }));
// //   const gcOffice = (i) => globalContact.offices[i];
// //   const cards = !useGlobal ? cmsCards : cmsCards.map((card) => {
// //     if (card.icon === "FaPhoneAlt") return { ...card, rows: rowsWith(card, [
// //       { label: "General Inquiry", value: globalContact.phone, link: toTelHref(globalContact.phone) },
// //       { label: "Toll Free", value: globalContact.toll_free, link: toTelHref(globalContact.toll_free) },
// //     ]) };
// //     if (card.icon === "FaEnvelope") return { ...card, rows: rowsWith(card, [
// //       { label: "General Info", value: globalContact.email, link: `mailto:${globalContact.email}` },
// //       { label: "Customer Care", value: globalContact.care_email, link: globalContact.care_email ? `mailto:${globalContact.care_email}` : "" },
// //     ]) };
// //     if (card.icon === "FaBuilding" && gcOffice(0)) return { ...card, rows: [{ label: "", value: gcOffice(0).address, link: "" }] };
// //     if (card.icon === "FaTools" && gcOffice(1)) return { ...card, rows: [{ label: "", value: gcOffice(1).address, link: "" }] };
// //     return card;
// //   });
// //   const experienceCenters = !useGlobal ? cmsExperienceCenters : {
// //     ...cmsExperienceCenters,
// //     centers: globalContact.experience_centers.map((c, i) => ({ id: `gc-${i}`, heading: c.name, address: c.address })),
// //   };

// //   return (
// //     <MainLayout>
// //       <JsonLd data={seo?.custom_schema} />
// //       <style dangerouslySetInnerHTML={{__html: `
// //         .contact-page-main .contact-hero {
// //           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
// //           padding: 100px 0 160px; 
// //           position: relative;
// //         }
// //         .contact-page-main .contact-hero::after {
// //           content: '';
// //           position: absolute;
// //           bottom: 0;
// //           left: 0;
// //           right: 0;
// //           height: 100px;
// //           background: linear-gradient(to top, #f8f9fa, transparent);
// //         }
// //         .contact-page-main .contact-overlap-container {
// //           margin-top: -100px;
// //           position: relative;
// //           z-index: 10;
// //         }
// //         .contact-page-main .contact-info-card {
// //           background: #ffffff;
// //           padding: 30px;
// //           border-radius: 16px;
// //           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
// //           border: 1px solid rgba(0,0,0,0.03);
// //           height: 100%;
// //           transition: all 0.3s ease;
// //           display: flex;
// //           align-items: flex-start;
// //           gap: 20px;
// //         }
// //         .contact-page-main .contact-info-card:hover {
// //           transform: translateY(-5px);
// //           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
// //           border-color: #ff914d;
// //         }
// //         .contact-page-main .contact-icon-wrapper {
// //           width: 55px;
// //           height: 55px;
// //           min-width: 55px;
// //           background: #fff4ed;
// //           color: #ff914d;
// //           border-radius: 50%;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           font-size: 22px;
// //         }
// //         .contact-page-main .contact-card-title {
// //           font-family: var(--dynamic-heading-font), sans-serif;
// //           font-weight: 700;
// //           font-size: 1.1rem;
// //           color: #0f172a;
// //           margin-bottom: 8px;
// //         }
// //         .contact-page-main .contact-card-text {
// //           font-family: var(--dynamic-paragraph-font), sans-serif;
// //           font-size: 0.95rem;
// //           color: #475569;
// //           margin-bottom: 0;
// //           line-height: 1.6;
// //         }
// //         .contact-page-main .contact-card-link {
// //           color: #475569;
// //           text-decoration: none;
// //           transition: 0.3s;
// //         }
// //         .contact-page-main .contact-card-link:hover {
// //           color: #ff914d;
// //         }
// //         /* MOB-02: phone and email links are full-width 44px tap rows on phones / tablets */
// //         @media (max-width: 991.98px) {
// //           .contact-page-main .contact-card-link {
// //             display: inline-flex; align-items: center; justify-content: flex-end;
// //             flex: 1; min-height: 44px; padding-left: 12px;
// //           }
// //         }
// //         .contact-page-main .form-wrapper-card {
// //           background: #ffffff;
// //           padding: 40px;
// //           border-radius: 20px;
// //           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
// //           border: 1px solid rgba(0,0,0,0.02);
// //         }
// //         .contact-page-main .contact-hero .hero-eyebrow {
// //           display: inline;
// //           margin: 0;
// //           line-height: inherit;
// //           font-size: inherit;
// //           font-weight: inherit !important;
// //         }
// //         .contact-page-main .hero-dynamic-text {
// //           color: var(--hero-text-color) !important;
// //         }
// //         .contact-page-main {
// //           overflow-x: clip;
// //           max-width: 100%;
// //         }

// //         /* Keep the same desktop design while reducing excess vertical space on phones. */
// //         @media (max-width: 767.98px) {
// //           .contact-page-main .contact-hero {
// //             padding: 56px 0 96px;
// //           }
// //           .contact-page-main .contact-overlap-container {
// //             margin-top: -64px;
// //           }
// //           .contact-page-main .contact-info-card {
// //             padding: 22px;
// //           }
// //           .contact-page-main .form-wrapper-card {
// //             padding: 22px;
// //             border-radius: 16px;
// //           }
// //           .contact-page-main .row.g-5 {
// //             --bs-gutter-y: 2rem;
// //             /* EA-178: stop the row being wider than the phone screen (it was clipped on the right) */
// //             --bs-gutter-x: 1rem;
// //           }
// //         }
// //       `}} />

// //       <main className="contact-page-main bg-light pb-0 overflow-hidden">
        
// //         {/* --- PREMIUM HERO SECTION --- */}
// //         <section className="contact-hero text-center text-lg-start"
// //           style={{ background: `linear-gradient(135deg, ${banner?.bgColorStart || "#0f172a"} 0%, ${banner?.bgColorEnd || "#1e293b"} 100%)` }}>
// //           <div className="container">
// //             <div className="row align-items-center">
// //               <div className="col-lg-8 mx-auto text-center">
// //                 {React.createElement(
// //                   safeEyebrowTag(banner.eyebrowTag),
// //                   {
// //                     className: `hero-dynamic-text${safeEyebrowTag(banner.eyebrowTag) !== "span" ? " hero-eyebrow" : ""}`,
// //                     style: { opacity: 0.9, "--hero-text-color": banner.headingColor || "#ffffff" },
// //                   },
// //                   banner.eyebrow
// //                 )}
// //                 {React.createElement(
// //                   safeTag(banner.headingTag, "h1"),
// //                   { className: "font-outfit fw-bold mb-3 hero-dynamic-text", style: { fontSize: 'clamp(2.5rem, 5vw, 4rem)', "--hero-text-color": banner.headingColor || "#ffffff" } },
// //                   banner.heading
// //                 )}
// //                 <p className="font-poppins mx-auto" style={{ maxWidth: '600px', fontSize: `${banner.descriptionFontSize || 18}px`, color: banner.descriptionColor || "#ffffff" }}>
// //                   {banner.description}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         {/* --- OVERLAPPING CONTENT SECTION --- */}
// //         <section className="contact-overlap-container pb-5">
// //           <div className="container">
// //             <div className="row g-5">
              
// //               {/* LEFT: Contact Information Grid */}
// //               <div className="col-lg-7">
// //                 <div className="row g-4">
// //                   {(Array.isArray(cards) ? cards : []).map((card) => (
// //                     <div className="col-md-6" key={card.id}>
// //                       <div className="contact-info-card flex-column align-items-start gap-3">
// //                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
// //                         <div className="w-100">
// //                           <h4 className="contact-card-title">{card.title}</h4>
// //                           {card.rows.map((row, i) => row.label ? (
// //                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
// //                               <span className="contact-card-text small">{row.label}</span>
// //                               {row.link ? (
// //                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
// //                                   {row.value}
// //                                 </a>
// //                               ) : (
// //                                 <span className="fw-bold text-dark">{row.value}</span>
// //                               )}
// //                             </div>
// //                           ) : (
// //                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
// //                           ))}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   ))}

// //                   {/* Experience Centers Card (Full Width) */}
// //                   <div className="col-md-12">
// //                     <div className="contact-info-card flex-column align-items-start gap-3">
// //                       <div className="d-flex align-items-center gap-3 w-100 border-bottom pb-3">
// //                          <div className="contact-icon-wrapper">
// //                            <RenderIcon name={experienceCenters.icon} />
// //                          </div>
// //                          <h4 className="contact-card-title mb-0 fs-4">{experienceCenters.heading}</h4>
// //                       </div>

// //                       <div className="row g-4 w-100 mx-0 pt-2">
// //                         {experienceCenters.centers.map((center) => (
// //                           <div className="col-md-6" key={center.id}>
// //                             <h6 className="font-outfit fw-bold mb-1" style={{color: '#ff914d', fontSize: '15px'}}>
// //                               {center.heading}
// //                             </h6>
// //                             <p className="contact-card-text small">
// //                               {center.address}
// //                             </p>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     </div>
// //                   </div>

// //                 </div>
// //               </div>

// //               {/* RIGHT: Contact Form Component */}
// //               <div className="col-lg-5">
// //                 <div className="form-wrapper-card h-100 sticky-lg-top" style={{top: '100px', zIndex: '5'}}>
// //                   <h3 className="font-outfit fw-bold text-dark mb-4 text-center">Send a Message</h3>
// //                   <ContactForm />
// //                 </div>
// //               </div>

// //             </div>
// //           </div>
// //         </section>

// //         {/* --- MAP SECTION --- */}
// //         <div className="mt-5">
// //           <MapSection locations={mapSection?.locations ?? []} heading={mapSection?.heading} headingTag={safeTag(mapSection?.headingTag, "h2")} />
// //         </div>
        
// //       </main>
// //     </MainLayout>
// //   );
// // }






// import React, { cache } from "react";
// import MainLayout from "../layouts/MainLayout";
// import ContactForm from "./ContactForm";
// import LocationsBlock from "./LocationsBlock";
// import { bannerHtml, heroBackground, bannerTextCss, centersHeadingHtml, centerPageUrl, contactJson, mergeCenters } from "@/utils/contactContent";
// import { sanitizeFaqHtml } from "@/utils/faqHtml";
// import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "react-icons/fa";
// import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
// import JsonLd from "../components/JsonLd";
// // Task 33: Global Site Settings (contact details)
// import { getGlobalContact } from "@/utils/globalContactServer";
// import { toTelHref } from "@/utils/globalContact";

// const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
// const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

// const DEFAULT_CONTACT_CONTENT = {
//   banner: {
//     headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
//     eyebrow: "Get in Touch",
//     eyebrowTag: "span",
//     description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
//     descriptionColor: "#ffffff", descriptionFontSize: 18,
//     bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
//   },
//   cards: [
//     { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
//       { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
//       { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
//     { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
//       { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
//       { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
//     { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
//       { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
//     { id: "4", icon: "FaTools", title: "Workshop", rows: [
//       { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
//   ],
//   experienceCenters: {
//     heading: "Experience Centers", icon: "FaStore",
//     centers: [
//       { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
//       { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
//       { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
//     ],
//   },
//   mapSection: {
//     heading: "Find Us Here",
//     locations: [],
//   },
// };

// export const revalidate = 60; 

// const getBaseUrl = () => {
//   return process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL;
// };

// const getSeoData = cache(async function getSeoData() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(
//       `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
//       { next: { revalidate: 60 } }
//     );
//     if (!res.ok) return null;
//     return await res.json();
//   } catch (err) {
//     console.error("SEO Fetch Error:", err);
//     return null;
//   }
// });

// const getContactPageContent = cache(async function getContactPageContent() {
//   try {
//     const baseURL = getBaseUrl();
//     const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
//     if (!res.ok) return DEFAULT_CONTACT_CONTENT;
//     const data = await res.json();
//     const row = Array.isArray(data) ? data[0] : data;
//     const parsed = contactJson(row?.json_content);
//     return parsed
//       ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
//       : DEFAULT_CONTACT_CONTENT;
//   } catch (err) {
//     console.error("Contact CMS Fetch Error:", err);
//     return DEFAULT_CONTACT_CONTENT;
//   }
// });

// export async function generateMetadata() {
//   const seo = await getSeoData();

//   const title =
//     seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
//   const description =
//     seo?.meta_description ||
//     "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

//   const ogTitle = seo?.og_title || title;
//   const ogDescription = seo?.og_description || description;

//   const canonical = getCanonicalUrl({
//     canonicalUrl: seo?.canonical_url,
//     fallbackPath: "/contact",
//   });
//   const { index, follow } = seo
//     ? getRobotsDirectives(seo)
//     : { index: true, follow: true };

//   return {
//     title,
//     description,
//     ...(seo?.keywords && { keywords: seo.keywords }),
//     alternates: { canonical },
//     robots: { index, follow },
//     openGraph: {
//       title: ogTitle,
//       description: ogDescription,
//       url: canonical,
//       type: "website",
//       images: seo?.og_image
//         ? [{ url: seo.og_image, width: 1200, height: 630 }]
//         : [{ url: "/images/new_hc_logo.png" }],
//     },
//   };
// }

// export default async function Contact() {
//   // These requests are independent; run them concurrently to reduce server wait time.
//   const [seo, contactContent, globalContact] = await Promise.all([
//     getSeoData(),
//     getContactPageContent(),
//     getGlobalContact(),
//   ]);

//   const {
//     banner = DEFAULT_CONTACT_CONTENT.banner,
//     cards: cmsCards = DEFAULT_CONTACT_CONTENT.cards,
//     experienceCenters: cmsExperienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
//   } = contactContent;

//   // Task 33: when "Contact page" is switched on in CMS > Global Site Settings, the Call / Email /
//   // Office / Workshop cards and the Experience Centers use the global details. Card titles, icons
//   // and row labels from the Contact CMS are kept; otherwise everything renders exactly as before.
//   const useGlobal = globalContact.sync.contact_page;
//   const rowsWith = (card, values) => values.filter((v) => v.value).map((v, i) => ({
//     label: card.rows?.[i]?.label ?? v.label, value: v.value, link: v.link,
//   }));
//   const gcOffice = (i) => globalContact.offices[i];
//   const cards = !useGlobal ? cmsCards : cmsCards.map((card) => {
//     if (card.icon === "FaPhoneAlt") return { ...card, rows: rowsWith(card, [
//       { label: "General Inquiry", value: globalContact.phone, link: toTelHref(globalContact.phone) },
//       { label: "Toll Free", value: globalContact.toll_free, link: toTelHref(globalContact.toll_free) },
//     ]) };
//     if (card.icon === "FaEnvelope") return { ...card, rows: rowsWith(card, [
//       { label: "General Info", value: globalContact.email, link: `mailto:${globalContact.email}` },
//       { label: "Customer Care", value: globalContact.care_email, link: globalContact.care_email ? `mailto:${globalContact.care_email}` : "" },
//     ]) };
//     if (card.icon === "FaBuilding" && gcOffice(0)) return { ...card, rows: [{ label: "", value: gcOffice(0).address, link: "" }] };
//     if (card.icon === "FaTools" && gcOffice(1)) return { ...card, rows: [{ label: "", value: gcOffice(1).address, link: "" }] };
//     return card;
//   });
//   const experienceCenters = !useGlobal ? cmsExperienceCenters : {
//     ...cmsExperienceCenters,
//     centers: mergeCenters(cmsExperienceCenters.centers, globalContact.experience_centers),
//   };

//   const locations = (experienceCenters?.centers || [])
//     .filter((c) => c.address)
//     .map((c) => ({ id: c.id, name: c.heading, address: c.address, image: c.image, mapSrc: c.mapSrc, pageUrl: centerPageUrl(c) }));

//   return (
//     <MainLayout>
//       <JsonLd data={seo?.custom_schema} />
//       <style dangerouslySetInnerHTML={{__html: `
//         .contact-page-main .contact-hero {
//           background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
//           padding: 100px 0 160px; 
//           position: relative;
//         }
//         .contact-page-main .contact-hero::after {
//           content: '';
//           position: absolute;
//           bottom: 0;
//           left: 0;
//           right: 0;
//           height: 100px;
//           background: linear-gradient(to top, #f8f9fa, transparent);
//         }
//         .contact-page-main .contact-overlap-container {
//           margin-top: -100px;
//           position: relative;
//           z-index: 10;
//         }
//         .contact-page-main .contact-info-card {
//           background: #ffffff;
//           padding: 30px;
//           border-radius: 16px;
//           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
//           border: 1px solid rgba(0,0,0,0.03);
//           height: 100%;
//           transition: all 0.3s ease;
//           display: flex;
//           align-items: flex-start;
//           gap: 20px;
//         }
//         .contact-page-main .contact-info-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 15px 35px rgba(255,145,77,0.1);
//           border-color: #ff914d;
//         }
//         .contact-page-main .contact-icon-wrapper {
//           width: 55px;
//           height: 55px;
//           min-width: 55px;
//           background: #fff4ed;
//           color: #ff914d;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 22px;
//         }
//         .contact-page-main .contact-card-title {
//           font-family: var(--dynamic-heading-font), sans-serif;
//           font-weight: 700;
//           font-size: 1.1rem;
//           color: #0f172a;
//           margin-bottom: 8px;
//         }
//         .contact-page-main .contact-card-text {
//           font-family: var(--dynamic-paragraph-font), sans-serif;
//           font-size: 0.95rem;
//           color: #475569;
//           margin-bottom: 0;
//           line-height: 1.6;
//         }
//         .contact-page-main .contact-card-link {
//           color: #475569;
//           text-decoration: none;
//           transition: 0.3s;
//         }
//         .contact-page-main .contact-card-link:hover {
//           color: #ff914d;
//         }
//         /* MOB-02: phone and email links are full-width 44px tap rows on phones / tablets */
//         @media (max-width: 991.98px) {
//           .contact-page-main .contact-card-link {
//             display: inline-flex; align-items: center; justify-content: flex-end;
//             flex: 1; min-height: 44px; padding-left: 12px;
//           }
//         }
//         .contact-page-main .form-wrapper-card {
//           background: #ffffff;
//           padding: 40px;
//           border-radius: 20px;
//           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
//           border: 1px solid rgba(0,0,0,0.02);
//         }
//         .contact-page-main .contact-hero .hero-eyebrow {
//           display: inline;
//           margin: 0;
//           line-height: inherit;
//           font-size: inherit;
//           font-weight: inherit !important;
//         }
//         .contact-page-main .hero-dynamic-text {
//           color: var(--hero-text-color) !important;
//         }
//         .contact-page-main {
//           overflow-x: clip;
//           max-width: 100%;
//         }

//         /* Keep the same desktop design while reducing excess vertical space on phones. */
//         @media (max-width: 767.98px) {
//           .contact-page-main .contact-hero {
//             padding: 56px 0 96px;
//           }
//           .contact-page-main .contact-overlap-container {
//             margin-top: -64px;
//           }
//           .contact-page-main .contact-info-card {
//             padding: 22px;
//           }
//           .contact-page-main .form-wrapper-card {
//             padding: 22px;
//             border-radius: 16px;
//           }
//           .contact-page-main .row.g-5 {
//             --bs-gutter-y: 2rem;
//             /* EA-178: stop the row being wider than the phone screen (it was clipped on the right) */
//             --bs-gutter-x: 1rem;
//           }
//         }
//         ${bannerTextCss(".contact-page-main .contact-hero-content")}
//         .contact-page-main .form-wrapper-card .contact_form {
//           background: transparent !important; border: 0 !important; box-shadow: none !important;
//           padding: 0 !important; margin: 0 !important; width: 100% !important; max-width: none !important;
//         }
//         .contact-page-main .contact-map-link {
//           display: inline-flex; align-items: center; min-height: 44px; margin-top: 8px;
//           font-size: 14px; font-weight: 600; color: #0f172a; text-decoration: underline;
//         }
//         .contact-page-main .location-card {
//           height: 100%; display: flex; flex-direction: column; overflow: hidden;
//           background: #fff; border-radius: 14px; border: 2px solid #e2e8f0;
//         }
//         .contact-page-main .location-card.is-active { border-color: #ff914d; }
//         .contact-page-main .location-photo { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; background: #eef2f7; }
//         .contact-page-main div.location-photo { display: flex; align-items: center; justify-content: center; font-size: 40px; color: #94a3b8; }
//         .contact-page-main .location-body { padding: 16px; }
//         .contact-page-main .location-body h3 { font-size: 1.15rem !important; line-height: 1.35; font-weight: 700; color: #0f172a; margin-bottom: 8px; }
//         .contact-page-main .location-body address { font-size: 14px; color: #475569; line-height: 1.6; margin-bottom: 8px; }
//         .contact-page-main .location-actions { display: flex; flex-wrap: wrap; column-gap: 16px; }
//         .contact-page-main .location-actions > * {
//           display: inline-flex; align-items: center; min-height: 44px; padding: 0;
//           background: none; border: 0; font-size: 14px; font-weight: 600; color: #0f172a; text-decoration: underline;
//         }
//         .contact-page-main .location-map { display: block; width: 100%; height: 360px; border: 0; border-radius: 14px; }
//         /* A lone last card fills the whole row instead of leaving a gap */
//         @media (min-width: 576px) {
//           .contact-page-main .location-col:last-child:nth-child(odd) { width: 100%; }
//           .contact-page-main .location-col:last-child:nth-child(odd) .location-card { flex-direction: row; }
//           .contact-page-main .location-col:last-child:nth-child(odd) .location-photo { width: 45%; flex-shrink: 0; aspect-ratio: auto; min-height: 220px; }
//         }
//         /* Desktop: map as tall as the cards, and stays in view when the list is long */
//         @media (min-width: 992px) {
//           .contact-page-main .location-map {
//             position: sticky; top: 110px; height: calc(100vh - 130px); max-height: 100%; min-height: 420px;
//           }
//         }
//       `}} />

//       <main className="contact-page-main bg-light pb-0">
        
//         {/* --- PREMIUM HERO SECTION --- */}
//         <section className="contact-hero text-center text-lg-start"
//           style={{ background: heroBackground(bannerHtml(banner), banner) }}>
//           <div className="container">
//             <div
//               className="col-lg-8 mx-auto text-center contact-hero-content"
//               dangerouslySetInnerHTML={{ __html: sanitizeFaqHtml(bannerHtml(banner)) }}
//             />
//           </div>
//         </section>

//         {/* --- OVERLAPPING CONTENT SECTION --- */}
//         <section className="contact-overlap-container pb-5">
//           <div className="container">
//             <div className="row g-4">
              
//               {/* LEFT: Contact Information Grid */}
//               <div className="col-lg-7 order-lg-1">
//                 <div className="row g-4 h-100">
//                   {(Array.isArray(cards) ? cards : []).map((card) => (
//                     <div className="col-md-6" key={card.id}>
//                       <div className="contact-info-card flex-column align-items-start gap-3">
//                         <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
//                         <div className="w-100">
//                           <h4 className="contact-card-title">{card.title}</h4>
//                           {card.rows.map((row, i) => row.label ? (
//                             <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
//                               <span className="contact-card-text small">{row.label}</span>
//                               {row.link ? (
//                                 <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
//                                   {row.value}
//                                 </a>
//                               ) : (
//                                 <span className="fw-bold text-dark">{row.value}</span>
//                               )}
//                             </div>
//                           ) : (
//                             <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
//                           ))}
//                           {card.rows.every((r) => !r.label && !r.link && r.value) && (
//                             <a className="contact-map-link" target="_blank" rel="noopener noreferrer"
//                               href={`https://www.google.com/maps?q=${encodeURIComponent(card.rows.map((r) => r.value).join(", "))}`}>
//                               View on map
//                             </a>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}

//                 </div>
//               </div>

//               {/* RIGHT: Contact Form Component */}
//               <div className="col-lg-5 order-first order-lg-2">
//                 <div className="form-wrapper-card h-100">
//                   <ContactForm />
//                 </div>
//               </div>

//             </div>
//           </div>
//         </section>

//         <LocationsBlock locations={locations} headingHtml={sanitizeFaqHtml(centersHeadingHtml(experienceCenters))} />

//       </main>
//     </MainLayout>
//   );
// }





import React, { cache } from "react";
import MainLayout from "../layouts/MainLayout";
import ContactForm from "./ContactForm";
import LocationsBlock from "./LocationsBlock";
import { bannerHtml, heroBackground, bannerTextCss, centersHeadingHtml, centerPageUrl, contactJson, mergeCenters } from "@/utils/contactContent";
import { sanitizeFaqHtml } from "@/utils/faqHtml";
import { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry } from "@/app/components/publicIcons";
import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import JsonLd from "../components/JsonLd";
// Task 33: Global Site Settings (contact details)
import { getGlobalContact } from "@/utils/globalContactServer";
import { toTelHref } from "@/utils/globalContact";

const ICON_MAP = { FaPhoneAlt, FaEnvelope, FaBuilding, FaStore, FaTools, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFax, FaGlobe, FaUser, FaHome, FaWarehouse, FaIndustry };
const RenderIcon = ({ name }) => { const Cmp = ICON_MAP[name] || FaPhoneAlt; return <Cmp />; };

const DEFAULT_CONTACT_CONTENT = {
  banner: {
    headingTag: "h1", heading: "Let's Design Your Dream Space", headingColor: "#ffffff",
    eyebrow: "Get in Touch",
    eyebrowTag: "span",
    description: "For inquiries regarding any interior design service or expert advice, our team is ready to help you bring your vision to life.",
    descriptionColor: "#ffffff", descriptionFontSize: 18,
    bgColorStart: "#0f172a", bgColorEnd: "#1e293b",
  },
  cards: [
    { id: "1", icon: "FaPhoneAlt", title: "Call Us", rows: [
      { label: "General Inquiry", value: "+91 7070701373", link: "tel:7070701373" },
      { label: "Toll Free", value: "1800-1200-532", link: "tel:18001200532" } ] },
    { id: "2", icon: "FaEnvelope", title: "Email Us", rows: [
      { label: "General Info", value: "info@hcinterior.in", link: "mailto:info@hcinterior.in" },
      { label: "Customer Care", value: "care@hcinterior.in", link: "mailto:care@hcinterior.in" } ] },
    { id: "3", icon: "FaBuilding", title: "Corporate Office", rows: [
      { label: "", value: "H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh - 201301", link: "" } ] },
    { id: "4", icon: "FaTools", title: "Workshop", rows: [
      { label: "", value: "Gata No - 336, Village - Upeda, Hapur, Uttar Pradesh 245201", link: "" } ] },
  ],
  experienceCenters: {
    heading: "Experience Centers", icon: "FaStore",
    centers: [
      { id: "1", heading: "Noida", address: "H101, LGF, Sector-63, Noida, Uttar Pradesh - 201301" },
      { id: "2", heading: "Gurugram (DDC Arcade)", address: "1st Floor, Plot No 1 Main, Sector 48 Road, Badshahpur Sohna Rd, Haryana - 122018" },
      { id: "3", heading: "Faridabad", address: "1st Floor, Plot No 24, near old Faridabad Metro Station, Sector 20A, Haryana - 121002" },
    ],
  },
  mapSection: {
    heading: "Find Us Here",
    locations: [],
  },
};

export const revalidate = 60; 

const getBaseUrl = () => {
  return process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;
};

const getSeoData = cache(async function getSeoData() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(
      `${baseURL}/seo-tag/route?path=${encodeURIComponent("/contact")}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("SEO Fetch Error:", err);
    return null;
  }
});

const getContactPageContent = cache(async function getContactPageContent() {
  try {
    const baseURL = getBaseUrl();
    const res = await fetch(`${baseURL}/cms-content/contact_page`, { next: { revalidate: 60 } });
    if (!res.ok) return DEFAULT_CONTACT_CONTENT;
    const data = await res.json();
    const row = Array.isArray(data) ? data[0] : data;
    const parsed = contactJson(row?.json_content);
    return parsed
      ? { ...DEFAULT_CONTACT_CONTENT, ...parsed }
      : DEFAULT_CONTACT_CONTENT;
  } catch (err) {
    console.error("Contact CMS Fetch Error:", err);
    return DEFAULT_CONTACT_CONTENT;
  }
});

export async function generateMetadata() {
  const seo = await getSeoData();

  const title =
    seo?.meta_title || "Book Free Consultation With High Creation Interior Noida";
  const description =
    seo?.meta_description ||
    "Make a call on +91 7070701373 for top notch interior designing services in Noida. Address : H-56, 1st Floor, Sector-63, Noida, Uttar Pradesh- 201301";

  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;

  const canonical = getCanonicalUrl({
    canonicalUrl: seo?.canonical_url,
    fallbackPath: "/contact",
  });
  const { index, follow } = seo
    ? getRobotsDirectives(seo)
    : { index: true, follow: true };

  return {
    title,
    description,
    ...(seo?.keywords && { keywords: seo.keywords }),
    alternates: { canonical },
    robots: { index, follow },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      type: "website",
      images: seo?.og_image
        ? [{ url: seo.og_image, width: 1200, height: 630 }]
        : [{ url: "/images/new_hc_logo.png" }],
    },
  };
}

export default async function Contact() {
  // These requests are independent; run them concurrently to reduce server wait time.
  const [seo, contactContent, globalContact] = await Promise.all([
    getSeoData(),
    getContactPageContent(),
    getGlobalContact(),
  ]);

  const {
    banner = DEFAULT_CONTACT_CONTENT.banner,
    cards: cmsCards = DEFAULT_CONTACT_CONTENT.cards,
    experienceCenters: cmsExperienceCenters = DEFAULT_CONTACT_CONTENT.experienceCenters,
  } = contactContent;

  // Task 33: when "Contact page" is switched on in CMS > Global Site Settings, the Call / Email /
  // Office / Workshop cards and the Experience Centers use the global details. Card titles, icons
  // and row labels from the Contact CMS are kept; otherwise everything renders exactly as before.
  const useGlobal = globalContact.sync.contact_page;
  const rowsWith = (card, values) => values.filter((v) => v.value).map((v, i) => ({
    label: card.rows?.[i]?.label ?? v.label, value: v.value, link: v.link,
  }));
  const gcOffice = (i) => globalContact.offices[i];
  const cards = !useGlobal ? cmsCards : cmsCards.map((card) => {
    if (card.icon === "FaPhoneAlt") return { ...card, rows: rowsWith(card, [
      { label: "General Inquiry", value: globalContact.phone, link: toTelHref(globalContact.phone) },
      { label: "Toll Free", value: globalContact.toll_free, link: toTelHref(globalContact.toll_free) },
    ]) };
    if (card.icon === "FaEnvelope") return { ...card, rows: rowsWith(card, [
      { label: "General Info", value: globalContact.email, link: `mailto:${globalContact.email}` },
      { label: "Customer Care", value: globalContact.care_email, link: globalContact.care_email ? `mailto:${globalContact.care_email}` : "" },
    ]) };
    if (card.icon === "FaBuilding" && gcOffice(0)) return { ...card, rows: [{ label: "", value: gcOffice(0).address, link: "" }] };
    if (card.icon === "FaTools" && gcOffice(1)) return { ...card, rows: [{ label: "", value: gcOffice(1).address, link: "" }] };
    return card;
  });
  const experienceCenters = !useGlobal ? cmsExperienceCenters : {
    ...cmsExperienceCenters,
    centers: mergeCenters(cmsExperienceCenters.centers, globalContact.experience_centers),
  };

  const locations = (experienceCenters?.centers || [])
    .filter((c) => c.address)
    .map((c) => ({ id: c.id, name: c.heading, address: c.address, image: c.image, mapSrc: c.mapSrc, pageUrl: centerPageUrl(c) }));

  return (
    <MainLayout>
      <JsonLd data={seo?.custom_schema} />
      <style dangerouslySetInnerHTML={{__html: `
        .contact-page-main .contact-hero {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          padding: 100px 0 160px; 
          position: relative;
        }
        .contact-page-main .contact-hero::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to top, #f8f9fa, transparent);
        }
        .contact-page-main .contact-overlap-container {
          margin-top: -100px;
          position: relative;
          z-index: 10;
        }
        .contact-page-main .contact-info-card {
          background: #ffffff;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.03);
          height: 100%;
          transition: all 0.3s ease;
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }
        .contact-page-main .contact-info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(255,145,77,0.1);
          border-color: #ff914d;
        }
        .contact-page-main .contact-icon-wrapper {
          width: 55px;
          height: 55px;
          min-width: 55px;
          background: #fff4ed;
          color: #ff914d;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }
        .contact-page-main .contact-card-title {
          font-family: var(--dynamic-heading-font), sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          color: #0f172a;
          margin-bottom: 8px;
        }
        .contact-page-main .contact-card-text {
          font-family: var(--dynamic-paragraph-font), sans-serif;
          font-size: 0.95rem;
          color: #475569;
          margin-bottom: 0;
          line-height: 1.6;
        }
        .contact-page-main .contact-card-link {
          color: #475569;
          text-decoration: none;
          transition: 0.3s;
        }
        .contact-page-main .contact-card-link:hover {
          color: #ff914d;
        }
        /* MOB-02: phone and email links are full-width 44px tap rows on phones / tablets */
        @media (max-width: 991.98px) {
          .contact-page-main .contact-card-link {
            display: inline-flex; align-items: center; justify-content: flex-end;
            flex: 1; min-height: 44px; padding-left: 12px;
          }
        }
        .contact-page-main .form-wrapper-card {
          background: #ffffff;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.06);
          border: 1px solid rgba(0,0,0,0.02);
        }
        .contact-page-main .contact-hero .hero-eyebrow {
          display: inline;
          margin: 0;
          line-height: inherit;
          font-size: inherit;
          font-weight: inherit !important;
        }
        .contact-page-main .hero-dynamic-text {
          color: var(--hero-text-color) !important;
        }
        .contact-page-main {
          overflow-x: clip;
          max-width: 100%;
        }

        /* Keep the same desktop design while reducing excess vertical space on phones. */
        @media (max-width: 767.98px) {
          .contact-page-main .contact-hero {
            padding: 56px 0 96px;
          }
          .contact-page-main .contact-overlap-container {
            margin-top: -64px;
          }
          .contact-page-main .contact-info-card {
            padding: 22px;
          }
          .contact-page-main .form-wrapper-card {
            padding: 22px;
            border-radius: 16px;
          }
          .contact-page-main .row.g-5 {
            --bs-gutter-y: 2rem;
            /* EA-178: stop the row being wider than the phone screen (it was clipped on the right) */
            --bs-gutter-x: 1rem;
          }
        }
        ${bannerTextCss(".contact-page-main .contact-hero-content")}
        .contact-page-main .form-wrapper-card .contact_form {
          background: transparent !important; border: 0 !important; box-shadow: none !important;
          padding: 0 !important; margin: 0 !important; width: 100% !important; max-width: none !important;
        }
        .contact-page-main .contact-map-link {
          display: inline-flex; align-items: center; min-height: 44px; margin-top: 8px;
          font-size: 14px; font-weight: 600; color: #0f172a; text-decoration: underline;
        }
        .contact-page-main .location-card {
          height: 100%; display: flex; flex-direction: column; overflow: hidden;
          background: #fff; border-radius: 14px; border: 2px solid #e2e8f0;
        }
        .contact-page-main .location-card.is-active { border-color: #ff914d; }
        .contact-page-main .location-photo { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; background: #eef2f7; }
        .contact-page-main div.location-photo { display: flex; align-items: center; justify-content: center; font-size: 40px; color: #94a3b8; }
        .contact-page-main .location-body { padding: 16px; }
        .contact-page-main .location-body h3 { font-size: 1.15rem !important; line-height: 1.35; font-weight: 700; color: #0f172a; margin-bottom: 8px; }
        .contact-page-main .location-body address { font-size: 14px; color: #475569; line-height: 1.6; margin-bottom: 8px; }
        .contact-page-main .location-actions { display: flex; flex-wrap: wrap; column-gap: 16px; }
        .contact-page-main .location-actions > * {
          display: inline-flex; align-items: center; min-height: 44px; padding: 0;
          background: none; border: 0; font-size: 14px; font-weight: 600; color: #0f172a; text-decoration: underline;
        }
        .contact-page-main .location-map { display: block; width: 100%; height: 360px; border: 0; border-radius: 14px; }
        /* A lone last card fills the whole row instead of leaving a gap */
        @media (min-width: 576px) {
          .contact-page-main .location-col:last-child:nth-child(odd) { width: 100%; }
          .contact-page-main .location-col:last-child:nth-child(odd) .location-card { flex-direction: row; }
          .contact-page-main .location-col:last-child:nth-child(odd) .location-photo { width: 45%; flex-shrink: 0; aspect-ratio: auto; min-height: 220px; }
        }
        /* Desktop: map as tall as the cards, and stays in view when the list is long */
        @media (min-width: 992px) {
          .contact-page-main .location-map {
            position: sticky; top: 110px; height: calc(100vh - 130px); max-height: 100%; min-height: 420px;
          }
        }
      `}} />

      <main className="contact-page-main bg-light pb-0">
        
        {/* --- PREMIUM HERO SECTION --- */}
        <section className="contact-hero text-center text-lg-start"
          style={{ background: heroBackground(bannerHtml(banner), banner) }}>
          <div className="container">
            <div
              className="col-lg-8 mx-auto text-center contact-hero-content"
              dangerouslySetInnerHTML={{ __html: sanitizeFaqHtml(bannerHtml(banner)) }}
            />
          </div>
        </section>

        {/* --- OVERLAPPING CONTENT SECTION --- */}
        <section className="contact-overlap-container pb-5">
          <div className="container">
            <div className="row g-4">
              
              {/* LEFT: Contact Information Grid */}
              <div className="col-lg-7 order-lg-1">
                <div className="row g-4 h-100">
                  {(Array.isArray(cards) ? cards : []).map((card) => (
                    <div className="col-md-6" key={card.id}>
                      <div className="contact-info-card flex-column align-items-start gap-3">
                        <div className="contact-icon-wrapper"><RenderIcon name={card.icon} /></div>
                        <div className="w-100">
                          <h4 className="contact-card-title">{card.title}</h4>
                          {card.rows.map((row, i) => row.label ? (
                            <div key={i} className={`d-flex justify-content-between align-items-center w-100 ${i < card.rows.length - 1 ? "border-bottom pb-2 mb-2" : ""}`}>
                              <span className="contact-card-text small">{row.label}</span>
                              {row.link ? (
                                <a href={row.link} className="contact-card-link fw-bold text-dark" aria-label={`Call or email ${row.value}`}>
                                  {row.value}
                                </a>
                              ) : (
                                <span className="fw-bold text-dark">{row.value}</span>
                              )}
                            </div>
                          ) : (
                            <p key={i} className="contact-card-text small fw-medium">{row.value}</p>
                          ))}
                          {card.rows.every((r) => !r.label && !r.link && r.value) && (
                            <a className="contact-map-link" target="_blank" rel="noopener noreferrer"
                              href={`https://www.google.com/maps?q=${encodeURIComponent(card.rows.map((r) => r.value).join(", "))}`}>
                              View on map
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>

              {/* RIGHT: Contact Form Component */}
              <div className="col-lg-5 order-first order-lg-2">
                <div className="form-wrapper-card h-100">
                  <ContactForm />
                </div>
              </div>

            </div>
          </div>
        </section>

        <LocationsBlock locations={locations} headingHtml={sanitizeFaqHtml(centersHeadingHtml(experienceCenters))} />

      </main>
    </MainLayout>
  );
}