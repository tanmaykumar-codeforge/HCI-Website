// // // "use client";

// // // import Link from "next/link";
// // // import { usePathname } from "next/navigation";
// // // import { useEffect, useMemo, useState } from "react";

// // // const SITE_URL = "https://hcinterior.in";
// // // const HOME_ITEM = { label: "Home", href: "/" };

// // // const CITY_ROUTES = [
// // //   { path: "/interior-designers-in-noida", city: "Noida", label: "Interior Designers in Noida" },
// // //   { path: "/interior-designers-in-greater-noida", city: "Greater Noida", label: "Interior Designers in Greater Noida" },
// // //   { path: "/interior-designers-in-delhi", city: "Delhi", label: "Interior Designers in Delhi" },
// // //   { path: "/interior-designers-in-gurgaon", city: "Gurgaon", label: "Interior Designers in Gurgaon" },
// // //   { path: "/best-interior-designers-in-faridabad", city: "Faridabad", label: "Interior Designers in Faridabad" },
// // //   { path: "/interior-designers-in-ghaziabad", city: "Ghaziabad", label: "Interior Designers in Ghaziabad" },
// // //   { path: "/interior-designers-in-manesar", city: "Manesar", label: "Interior Designers in Manesar" },
// // // ];

// // // const SECTION_LABELS = {
// // //   about: "About Us",
// // //   "about-us": "About Us",
// // //   "award-gallery": "Awards",
// // //   awards: "Awards",
// // //   blog: "Blog",
// // //   career: "Career",
// // //   contact: "Contact",
// // //   "design-idea": "Design Ideas",
// // //   "designer-choice": "Designer Choice",
// // //   experience: "Experience Centers",
// // //   "experience-center": "Experience Centers",
// // //   "experience-center-faridabad": "Experience Centers",
// // //   "experience-center-gurugram": "Experience Centers",
// // //   "experience-center-new-delhi": "Experience Centers",
// // //   "experience-center-noida": "Experience Centers",
// // //   "experience-center-noida-extension": "Experience Centers",
// // //   faq: "FAQs",
// // //   furniture: "Furniture",
// // //   gallery: "Gallery",
// // //   "how-its-works": "How It Works",
// // //   "home-interior": "Home Interior",
// // //   "interior-inner": "Interior Design",
// // //   "letest-video-project": "Latest Video Projects",
// // //   "living-room": "Living Room Designs",
// // //   "luxury-projects": "Luxury Projects",
// // //   "portfolio": "Portfolio",
// // //   product: "Products",
// // //   "ready-togo-design": "Ready to Go Designs",
// // //   "reallife-portfolio": "Real Life Projects",
// // //   "reclaimed-wood": "Reclaimed Wood Furniture",
// // //   rattan: "Rattan Furniture",
// // //   "residential-projects": "Residential Projects",
// // //   services: "Services",
// // //   "spacesaving-furniture": "Space Saving Furniture",
// // //   "sustainable-furniture": "Sustainable Furniture",
// // //   team: "Our Team",
// // //   wallpaper: "Wallpaper",
// // //   "what-we-offer": "What We Offer",
// // // };

// // // const CENTER_NAMES = {
// // //   faridabad: "Faridabad",
// // //   gurugram: "Gurugram",
// // //   "new-delhi": "New Delhi",
// // //   noida: "Noida",
// // //   "noida-extension": "Noida Extension",
// // // };

// // // const normalizePath = (value) => {
// // //   const path = String(value || "/").split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
// // //   if (!path || path === "/") return "/";
// // //   return path.replace(/\/$/, "");
// // // };

// // // const humanize = (value) => String(value || "")
// // //   .replace(/\.(html?|aspx?)$/i, "")
// // //   .replace(/[-_]+/g, " ")
// // //   .replace(/\s+/g, " ")
// // //   .trim()
// // //   .replace(/\b\w/g, (letter) => letter.toUpperCase());

// // // const centerNameFromSlug = (value) => {
// // //   const slug = String(value || "").replace(/^experience-center-/, "");
// // //   const key = slug.toLowerCase();
// // //   return CENTER_NAMES[key] || humanize(slug);
// // // };

// // // const safeHeading = (value) => String(value || "").replace(/\s+/g, " ").trim();

// // // function resolveCityOrArea(path) {
// // //   const segment = path.split("/").filter(Boolean)[0] || "";

// // //   // Dwarka is managed as a sub-city page and belongs under the Delhi city page.
// // //   if (segment === "interior-designers-in-dwarka") {
// // //     return {
// // //       items: [
// // //         HOME_ITEM,
// // //         { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
// // //         { label: "Dwarka Delhi" },
// // //       ],
// // //       usePageHeading: false,
// // //     };
// // //   }

// // //   // Area pages use the matching city URL as the parent, not a generic Services link.
// // //   for (const city of CITY_ROUTES) {
// // //     if (path === city.path) {
// // //       return { items: [HOME_ITEM, { label: city.label }], usePageHeading: false };
// // //     }
// // //     if (segment.startsWith(`${city.path.slice(1)}-`)) {
// // //       const locality = segment.slice(city.path.slice(1).length + 1);
// // //       return {
// // //         items: [
// // //           HOME_ITEM,
// // //           { label: city.label, href: city.path },
// // //           { label: `${humanize(locality)} ${city.city}` },
// // //         ],
// // //         usePageHeading: false,
// // //       };
// // //     }
// // //   }

// // //   // Legacy/singular area URL forms, e.g. /interior-designer-in-sector-150-noida.
// // //   const singularArea = segment.match(/^interior-designers?-in-(.+)-(noida|greater-noida|ghaziabad|faridabad|gurgaon|delhi)$/i);
// // //   if (singularArea) {
// // //     const cityKey = singularArea[2].toLowerCase();
// // //     const city = CITY_ROUTES.find((entry) => {
// // //       if (cityKey === "gurgaon") return entry.city === "Gurgaon";
// // //       return entry.city.toLowerCase().replace(/\s+/g, "-") === cityKey;
// // //     });
// // //     if (city) {
// // //       return {
// // //         items: [HOME_ITEM, { label: city.label, href: city.path }, { label: `${humanize(singularArea[1])} ${city.city}` }],
// // //         usePageHeading: false,
// // //       };
// // //     }
// // //   }

// // //   // A number of Ghaziabad area URLs place the city name at the end of the slug.
// // //   const ghaziabadArea = segment.match(/^interior-designers?-in-(.+)-ghaziabad$/i);
// // //   if (ghaziabadArea && ghaziabadArea[1] !== "ghaziabad") {
// // //     return {
// // //       items: [
// // //         HOME_ITEM,
// // //         { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
// // //         { label: `${humanize(ghaziabadArea[1])} Ghaziabad` },
// // //       ],
// // //       usePageHeading: false,
// // //     };
// // //   }

// // //   return null;
// // // }

// // // function resolveExperienceCenter(path, segments) {
// // //   const first = segments[0] || "";
// // //   let centerSlug = "";
// // //   let isGallery = false;

// // //   if (first.startsWith("experience-center-") && first !== "experience-center") {
// // //     centerSlug = first;
// // //     isGallery = segments.includes("gallery");
// // //   } else if (first === "experience-center" && segments[1]?.startsWith("experience-center-")) {
// // //     centerSlug = segments[1];
// // //     isGallery = segments.includes("gallery");
// // //   } else if (first === "experience-center" && segments.length === 1) {
// // //     return { items: [HOME_ITEM, { label: "Experience Centers" }], usePageHeading: false };
// // //   }

// // //   if (!centerSlug) return null;

// // //   const city = centerNameFromSlug(centerSlug);
// // //   const centerHref = first === "experience-center" ? `/${centerSlug}` : `/${centerSlug}`;
// // //   const items = [
// // //     HOME_ITEM,
// // //     { label: "Experience Centers", href: "/experience-center" },
// // //     { label: city, href: centerHref },
// // //   ];
// // //   if (isGallery) items.push({ label: "Gallery" });
// // //   return { items, usePageHeading: isGallery };
// // // }

// // // function resolveGalleryRoute(path, segments) {
// // //   const galleryIndex = segments.findIndex((part) => part === "gallery" || part === "project-gallery");
// // //   if (galleryIndex < 0) return null;

// // //   const root = segments[0] || "";
// // //   const parentLabel = SECTION_LABELS[root] || humanize(root);
// // //   const parentHref = `/${root}`;
// // //   const items = [HOME_ITEM, { label: parentLabel, href: parentHref }];

// // //   if (root === "experience-center" && segments[1]?.startsWith("experience-center-")) {
// // //     items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
// // //     items.push({ label: centerNameFromSlug(segments[1]), href: `/${segments[1]}` });
// // //   } else if (root.startsWith("experience-center-")) {
// // //     items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
// // //     items.push({ label: centerNameFromSlug(root), href: `/${root}` });
// // //   }

// // //   items.push({ label: "Gallery" });
// // //   return { items, usePageHeading: true };
// // // }

// // // function resolveBreadcrumbs(pathname, pageHeading = "") {
// // //   const path = normalizePath(pathname);
// // //   if (path === "/" || path === "/home") return { items: [], usePageHeading: false };

// // //   const segments = path.split("/").filter(Boolean);
// // //   const first = segments[0] || "";
// // //   const heading = safeHeading(pageHeading);

// // //   if (first === "blog" && segments[1] === "category" && segments[2]) {
// // //     return {
// // //       items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: humanize(segments[2]) }],
// // //       usePageHeading: false,
// // //     };
// // //   }
// // //   if (first === "blog" && segments[1]) {
// // //     return {
// // //       items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: heading || humanize(segments[1]) }],
// // //       usePageHeading: true,
// // //     };
// // //   }

// // //   const cityOrArea = resolveCityOrArea(path);
// // //   if (cityOrArea) return cityOrArea;

// // //   const experienceCenter = resolveExperienceCenter(path, segments);
// // //   if (experienceCenter) {
// // //     if (experienceCenter.usePageHeading && heading) {
// // //       const items = experienceCenter.items.slice();
// // //       items[items.length - 1] = { ...items[items.length - 1], label: heading };
// // //       return { items, usePageHeading: false };
// // //     }
// // //     return experienceCenter;
// // //   }

// // //   const gallery = resolveGalleryRoute(path, segments);
// // //   if (gallery) {
// // //     if (heading) {
// // //       const items = gallery.items.slice();
// // //       items[items.length - 1] = { ...items[items.length - 1], label: heading };
// // //       return { items, usePageHeading: false };
// // //     }
// // //     return gallery;
// // //   }

// // //   if (first === "services-detail") {
// // //     return { items: [HOME_ITEM, { label: "Services", href: "/services" }, { label: heading || "Interior Design Services" }], usePageHeading: true };
// // //   }

// // //   // CMS basic pages live under /p/<slug>; "p" is not a real section.
// // //   if (first === "p" && segments[1]) {
// // //     return { items: [HOME_ITEM, { label: heading || humanize(segments[1]) }], usePageHeading: true };
// // //   }

// // //   const sectionLabel = SECTION_LABELS[first] || humanize(first);
// // //   if (segments.length === 1) {
// // //     return { items: [HOME_ITEM, { label: heading || sectionLabel }], usePageHeading: true };
// // //   }

// // //   return {
// // //     items: [HOME_ITEM, { label: sectionLabel, href: `/${first}` }, { label: heading || humanize(segments[segments.length - 1]) }],
// // //     usePageHeading: true,
// // //   };
// // // }

// // // function getVisiblePageHeading() {
// // //   if (typeof document === "undefined") return "";
// // //   const main = document.querySelector("main");
// // //   const heading = main?.querySelector("h1")
// // //     || main?.querySelector("h2")
// // //     || main?.querySelector("h3")
// // //     || main?.querySelector("h4")
// // //     || main?.querySelector("h5")
// // //     || main?.querySelector("h6");
// // //   return safeHeading(heading?.textContent);
// // // }

// // // export default function Breadcrumbs({ items: suppliedItems }) {
// // //   const pathname = usePathname() || "/";
// // //   const hasSuppliedItems = Array.isArray(suppliedItems) && suppliedItems.length > 0;
// // //   const [pageHeading, setPageHeading] = useState("");

// // //   useEffect(() => {
// // //     if (hasSuppliedItems) return;
// // //     setPageHeading(getVisiblePageHeading());
// // //   }, [pathname, hasSuppliedItems]);

// // //   const breadcrumbItems = useMemo(() => {
// // //     const rawItems = hasSuppliedItems
// // //       ? suppliedItems
// // //       : resolveBreadcrumbs(pathname, pageHeading).items;
// // //     if (!Array.isArray(rawItems) || rawItems.length === 0) return [];
// // //     const normalized = rawItems
// // //       .filter((item) => item && safeHeading(item.label))
// // //       .map((item) => ({ label: safeHeading(item.label), href: item.href || "" }));
// // //     if (!normalized.length) return [];
// // //     if (normalized[0].label.toLowerCase() !== "home") normalized.unshift(HOME_ITEM);
// // //     return normalized;
// // //   }, [hasSuppliedItems, suppliedItems, pathname, pageHeading]);

// // //   if (!breadcrumbItems.length) return null;

// // //   const structuredData = {
// // //     "@context": "https://schema.org",
// // //     "@type": "BreadcrumbList",
// // //     itemListElement: breadcrumbItems.map((item, index) => ({
// // //       "@type": "ListItem",
// // //       position: index + 1,
// // //       name: item.label,
// // //       // Google allows the last item to have no URL. usePathname() can be the internal
// // //       // rewritten path during server rendering, so it is not used here.
// // //       ...(item.href ? { item: new URL(item.href, SITE_URL).toString() } : {}),
// // //     })),
// // //   };

// // //   return (
// // //     <>
// // //       <nav className="hc-breadcrumbs" aria-label="Breadcrumb">
// // //         <div className="container hc-breadcrumbs__container">
// // //           <ol className="hc-breadcrumbs__list">
// // //             {breadcrumbItems.map((item, index) => {
// // //               const isCurrent = index === breadcrumbItems.length - 1;
// // //               return (
// // //                 <li className="hc-breadcrumbs__item" key={`${item.label}-${index}`}>
// // //                   {isCurrent ? (
// // //                     <span aria-current="page">{item.label}</span>
// // //                   ) : (
// // //                     <Link href={item.href || "/"}>{item.label}</Link>
// // //                   )}
// // //                 </li>
// // //               );
// // //             })}
// // //           </ol>
// // //         </div>
// // //       </nav>
// // //       <script
// // //         type="application/ld+json"
// // //         dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
// // //       />
// // //     </>
// // //   );
// // // }




// // "use client";

// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { useEffect, useMemo, useState } from "react";

// // const SITE_URL = "https://hcinterior.in";
// // const HOME_ITEM = { label: "Home", href: "/" };

// // const CITY_ROUTES = [
// //   { path: "/interior-designers-in-noida", city: "Noida", label: "Interior Designers in Noida" },
// //   { path: "/interior-designers-in-greater-noida", city: "Greater Noida", label: "Interior Designers in Greater Noida" },
// //   { path: "/interior-designers-in-delhi", city: "Delhi", label: "Interior Designers in Delhi" },
// //   { path: "/interior-designers-in-gurgaon", city: "Gurgaon", label: "Interior Designers in Gurgaon" },
// //   { path: "/best-interior-designers-in-faridabad", city: "Faridabad", label: "Interior Designers in Faridabad" },
// //   { path: "/interior-designers-in-ghaziabad", city: "Ghaziabad", label: "Interior Designers in Ghaziabad" },
// //   { path: "/interior-designers-in-manesar", city: "Manesar", label: "Interior Designers in Manesar" },
// // ];

// // const SECTION_LABELS = {
// //   about: "About Us",
// //   "about-us": "About Us",
// //   "award-gallery": "Awards",
// //   awards: "Awards",
// //   blog: "Blog",
// //   career: "Career",
// //   contact: "Contact",
// //   "design-idea": "Design Ideas",
// //   "designer-choice": "Designer Choice",
// //   experience: "Experience Centers",
// //   "experience-center": "Experience Centers",
// //   "experience-center-faridabad": "Experience Centers",
// //   "experience-center-gurugram": "Experience Centers",
// //   "experience-center-new-delhi": "Experience Centers",
// //   "experience-center-noida": "Experience Centers",
// //   "experience-center-noida-extension": "Experience Centers",
// //   faq: "FAQs",
// //   furniture: "Furniture",
// //   gallery: "Gallery",
// //   "how-its-works": "How It Works",
// //   "home-interior": "Home Interior",
// //   "interior-inner": "Interior Design",
// //   "letest-video-project": "Latest Video Projects",
// //   "living-room": "Living Room Designs",
// //   "luxury-projects": "Luxury Projects",
// //   "portfolio": "Portfolio",
// //   product: "Products",
// //   "ready-togo-design": "Ready to Go Designs",
// //   "reallife-portfolio": "Real Life Projects",
// //   "reclaimed-wood": "Reclaimed Wood Furniture",
// //   rattan: "Rattan Furniture",
// //   "residential-projects": "Residential Projects",
// //   services: "Services",
// //   "spacesaving-furniture": "Space Saving Furniture",
// //   "sustainable-furniture": "Sustainable Furniture",
// //   team: "Our Team",
// //   wallpaper: "Wallpaper",
// //   "what-we-offer": "What We Offer",
// // };

// // const CENTER_NAMES = {
// //   faridabad: "Faridabad",
// //   gurugram: "Gurugram",
// //   "new-delhi": "New Delhi",
// //   noida: "Noida",
// //   "noida-extension": "Noida Extension",
// // };

// // const normalizePath = (value) => {
// //   const path = String(value || "/").split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
// //   if (!path || path === "/") return "/";
// //   return path.replace(/\/$/, "");
// // };

// // const humanize = (value) => String(value || "")
// //   .replace(/\.(html?|aspx?)$/i, "")
// //   .replace(/[-_]+/g, " ")
// //   .replace(/\s+/g, " ")
// //   .trim()
// //   .replace(/\b\w/g, (letter) => letter.toUpperCase());

// // const centerNameFromSlug = (value) => {
// //   const slug = String(value || "").replace(/^experience-center-/, "");
// //   const key = slug.toLowerCase();
// //   return CENTER_NAMES[key] || humanize(slug);
// // };

// // const safeHeading = (value) => String(value || "").replace(/\s+/g, " ").trim();

// // function resolveCityOrArea(path) {
// //   const segment = path.split("/").filter(Boolean)[0] || "";

// //   // Dwarka is managed as a sub-city page and belongs under the Delhi city page.
// //   if (segment === "interior-designers-in-dwarka") {
// //     return {
// //       items: [
// //         HOME_ITEM,
// //         { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
// //         { label: "Dwarka Delhi" },
// //       ],
// //       usePageHeading: false,
// //     };
// //   }

// //   // Area pages use the matching city URL as the parent, not a generic Services link.
// //   for (const city of CITY_ROUTES) {
// //     if (path === city.path) {
// //       return { items: [HOME_ITEM, { label: city.label }], usePageHeading: false };
// //     }
// //     if (segment.startsWith(`${city.path.slice(1)}-`)) {
// //       const locality = segment.slice(city.path.slice(1).length + 1);
// //       return {
// //         items: [
// //           HOME_ITEM,
// //           { label: city.label, href: city.path },
// //           { label: `${humanize(locality)} ${city.city}` },
// //         ],
// //         usePageHeading: false,
// //       };
// //     }
// //   }

// //   // Legacy/singular area URL forms, e.g. /interior-designer-in-sector-150-noida.
// //   const singularArea = segment.match(/^interior-designers?-in-(.+)-(noida|greater-noida|ghaziabad|faridabad|gurgaon|delhi)$/i);
// //   if (singularArea) {
// //     const cityKey = singularArea[2].toLowerCase();
// //     const city = CITY_ROUTES.find((entry) => {
// //       if (cityKey === "gurgaon") return entry.city === "Gurgaon";
// //       return entry.city.toLowerCase().replace(/\s+/g, "-") === cityKey;
// //     });
// //     if (city) {
// //       return {
// //         items: [HOME_ITEM, { label: city.label, href: city.path }, { label: `${humanize(singularArea[1])} ${city.city}` }],
// //         usePageHeading: false,
// //       };
// //     }
// //   }

// //   // A number of Ghaziabad area URLs place the city name at the end of the slug.
// //   const ghaziabadArea = segment.match(/^interior-designers?-in-(.+)-ghaziabad$/i);
// //   if (ghaziabadArea && ghaziabadArea[1] !== "ghaziabad") {
// //     return {
// //       items: [
// //         HOME_ITEM,
// //         { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
// //         { label: `${humanize(ghaziabadArea[1])} Ghaziabad` },
// //       ],
// //       usePageHeading: false,
// //     };
// //   }

// //   return null;
// // }

// // function resolveExperienceCenter(path, segments) {
// //   const first = segments[0] || "";
// //   let centerSlug = "";
// //   let isGallery = false;

// //   if (first.startsWith("experience-center-") && first !== "experience-center") {
// //     centerSlug = first;
// //     isGallery = segments.includes("gallery");
// //   } else if (first === "experience-center" && segments[1]?.startsWith("experience-center-")) {
// //     centerSlug = segments[1];
// //     isGallery = segments.includes("gallery");
// //   } else if (first === "experience-center" && segments.length === 1) {
// //     return { items: [HOME_ITEM, { label: "Experience Centers" }], usePageHeading: false };
// //   }

// //   if (!centerSlug) return null;

// //   const city = centerNameFromSlug(centerSlug);
// //   const centerHref = first === "experience-center" ? `/${centerSlug}` : `/${centerSlug}`;
// //   const items = [
// //     HOME_ITEM,
// //     { label: "Experience Centers", href: "/experience-center" },
// //     { label: city, href: centerHref },
// //   ];
// //   if (isGallery) items.push({ label: "Gallery" });
// //   return { items, usePageHeading: isGallery };
// // }

// // function resolveGalleryRoute(path, segments) {
// //   const galleryIndex = segments.findIndex((part) => part === "gallery" || part === "project-gallery");
// //   if (galleryIndex < 0) return null;

// //   const root = segments[0] || "";
// //   const parentLabel = SECTION_LABELS[root] || humanize(root);
// //   const parentHref = `/${root}`;
// //   const items = [HOME_ITEM, { label: parentLabel, href: parentHref }];

// //   if (root === "experience-center" && segments[1]?.startsWith("experience-center-")) {
// //     items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
// //     items.push({ label: centerNameFromSlug(segments[1]), href: `/${segments[1]}` });
// //   } else if (root.startsWith("experience-center-")) {
// //     items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
// //     items.push({ label: centerNameFromSlug(root), href: `/${root}` });
// //   }

// //   items.push({ label: "Gallery" });
// //   return { items, usePageHeading: true };
// // }

// // function resolveBreadcrumbs(pathname, pageHeading = "") {
// //   const path = normalizePath(pathname);
// //   if (path === "/" || path === "/home") return { items: [], usePageHeading: false };

// //   const segments = path.split("/").filter(Boolean);
// //   const first = segments[0] || "";
// //   const heading = safeHeading(pageHeading);

// //   if (first === "blog" && segments[1] === "category" && segments[2]) {
// //     return {
// //       items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: humanize(segments[2]) }],
// //       usePageHeading: false,
// //     };
// //   }
// //   if (first === "blog" && segments[1]) {
// //     return {
// //       items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: heading || humanize(segments[1]) }],
// //       usePageHeading: true,
// //     };
// //   }

// //   const cityOrArea = resolveCityOrArea(path);
// //   if (cityOrArea) return cityOrArea;

// //   const experienceCenter = resolveExperienceCenter(path, segments);
// //   if (experienceCenter) {
// //     if (experienceCenter.usePageHeading && heading) {
// //       const items = experienceCenter.items.slice();
// //       items[items.length - 1] = { ...items[items.length - 1], label: heading };
// //       return { items, usePageHeading: false };
// //     }
// //     return experienceCenter;
// //   }

// //   const gallery = resolveGalleryRoute(path, segments);
// //   if (gallery) {
// //     if (heading) {
// //       const items = gallery.items.slice();
// //       items[items.length - 1] = { ...items[items.length - 1], label: heading };
// //       return { items, usePageHeading: false };
// //     }
// //     return gallery;
// //   }

// //   if (first === "services-detail") {
// //     return { items: [HOME_ITEM, { label: "Services", href: "/services" }, { label: heading || "Interior Design Services" }], usePageHeading: true };
// //   }

// //   // CMS basic pages live under /p/<slug>; "p" is not a real section.
// //   if (first === "p" && segments[1]) {
// //     return { items: [HOME_ITEM, { label: heading || humanize(segments[1]) }], usePageHeading: true };
// //   }

// //   const sectionLabel = SECTION_LABELS[first] || humanize(first);
// //   if (segments.length === 1) {
// //     return { items: [HOME_ITEM, { label: heading || sectionLabel }], usePageHeading: true };
// //   }

// //   return {
// //     items: [HOME_ITEM, { label: sectionLabel, href: `/${first}` }, { label: heading || humanize(segments[segments.length - 1]) }],
// //     usePageHeading: true,
// //   };
// // }

// // function getVisiblePageHeading() {
// //   if (typeof document === "undefined") return "";
// //   const main = document.querySelector("main");
// //   const heading = main?.querySelector("h1")
// //     || main?.querySelector("h2")
// //     || main?.querySelector("h3")
// //     || main?.querySelector("h4")
// //     || main?.querySelector("h5")
// //     || main?.querySelector("h6");
// //   return safeHeading(heading?.textContent);
// // }

// // export default function Breadcrumbs({ items: suppliedItems }) {
// //   const pathname = usePathname() || "/";
// //   const hasSuppliedItems = Array.isArray(suppliedItems) && suppliedItems.length > 0;
// //   const [pageHeading, setPageHeading] = useState("");

// //   useEffect(() => {
// //     if (hasSuppliedItems) return;
// //     setPageHeading(getVisiblePageHeading());
// //   }, [pathname, hasSuppliedItems]);

// //   const breadcrumbItems = useMemo(() => {
// //     const rawItems = hasSuppliedItems
// //       ? suppliedItems
// //       : resolveBreadcrumbs(pathname, pageHeading).items;
// //     if (!Array.isArray(rawItems) || rawItems.length === 0) return [];
// //     const normalized = rawItems
// //       .filter((item) => item && safeHeading(item.label))
// //       .map((item) => ({ label: safeHeading(item.label), href: item.href || "" }));
// //     if (!normalized.length) return [];
// //     if (normalized[0].label.toLowerCase() !== "home") normalized.unshift(HOME_ITEM);
// //     return normalized;
// //   }, [hasSuppliedItems, suppliedItems, pathname, pageHeading]);

// //   if (!breadcrumbItems.length) return null;

// //   const structuredData = {
// //     "@context": "https://schema.org",
// //     "@type": "BreadcrumbList",
// //     itemListElement: breadcrumbItems.map((item, index) => ({
// //       "@type": "ListItem",
// //       position: index + 1,
// //       name: item.label,
// //       // Google allows the last item to have no URL. usePathname() can be the internal
// //       // rewritten path during server rendering, so it is not used here.
// //       ...(item.href ? { item: new URL(item.href, SITE_URL).toString() } : {}),
// //     })),
// //   };

// //   return (
// //     <>
// //       <nav className="hc-breadcrumbs" aria-label="Breadcrumb">
// //         <div className="container hc-breadcrumbs__container">
// //           <ol className="hc-breadcrumbs__list">
// //             {breadcrumbItems.map((item, index) => {
// //               const isCurrent = index === breadcrumbItems.length - 1;
// //               return (
// //                 <li className="hc-breadcrumbs__item" key={`${item.label}-${index}`}>
// //                   {isCurrent ? (
// //                     <span aria-current="page">{item.label}</span>
// //                   ) : (
// //                     <Link href={item.href || "/"} prefetch={false}>{item.label}</Link>
// //                   )}
// //                 </li>
// //               );
// //             })}
// //           </ol>
// //         </div>
// //       </nav>
// //       <script
// //         type="application/ld+json"
// //         dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
// //       />
// //     </>
// //   );
// // }




// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useMemo, useState } from "react";

// const SITE_URL = "https://hcinterior.in";
// const HOME_ITEM = { label: "Home", href: "/" };

// const CITY_ROUTES = [
//   { path: "/interior-designers-in-noida", city: "Noida", label: "Interior Designers in Noida" },
//   { path: "/interior-designers-in-greater-noida", city: "Greater Noida", label: "Interior Designers in Greater Noida" },
//   { path: "/interior-designers-in-delhi", city: "Delhi", label: "Interior Designers in Delhi" },
//   { path: "/interior-designers-in-gurgaon", city: "Gurgaon", label: "Interior Designers in Gurgaon" },
//   { path: "/best-interior-designers-in-faridabad", city: "Faridabad", label: "Interior Designers in Faridabad" },
//   { path: "/interior-designers-in-ghaziabad", city: "Ghaziabad", label: "Interior Designers in Ghaziabad" },
//   { path: "/interior-designers-in-manesar", city: "Manesar", label: "Interior Designers in Manesar" },
// ];

// const SECTION_LABELS = {
//   about: "About Us",
//   "about-us": "About Us",
//   "award-gallery": "Awards",
//   awards: "Awards",
//   blog: "Blog",
//   career: "Career",
//   contact: "Contact",
//   "design-idea": "Design Ideas",
//   "designer-choice": "Designer Choice",
//   experience: "Experience Centers",
//   "experience-center": "Experience Centers",
//   "experience-center-faridabad": "Experience Centers",
//   "experience-center-gurugram": "Experience Centers",
//   "experience-center-new-delhi": "Experience Centers",
//   "experience-center-noida": "Experience Centers",
//   "experience-center-noida-extension": "Experience Centers",
//   faq: "FAQs",
//   furniture: "Furniture",
//   gallery: "Gallery",
//   "how-its-works": "How It Works",
//   "home-interior": "Home Interior",
//   "interior-inner": "Interior Design",
//   "letest-video-project": "Latest Video Projects",
//   "living-room": "Living Room Designs",
//   "luxury-projects": "Luxury Projects",
//   "portfolio": "Portfolio",
//   product: "Products",
//   "ready-togo-design": "Ready to Go Designs",
//   "reallife-portfolio": "Real Life Projects",
//   "reclaimed-wood": "Reclaimed Wood Furniture",
//   rattan: "Rattan Furniture",
//   "residential-projects": "Residential Projects",
//   services: "Services",
//   "spacesaving-furniture": "Space Saving Furniture",
//   "sustainable-furniture": "Sustainable Furniture",
//   team: "Our Team",
//   wallpaper: "Wallpaper",
//   "what-we-offer": "What We Offer",
// };

// const CENTER_NAMES = {
//   faridabad: "Faridabad",
//   gurugram: "Gurugram",
//   "new-delhi": "New Delhi",
//   noida: "Noida",
//   "noida-extension": "Noida Extension",
// };

// const normalizePath = (value) => {
//   const path = String(value || "/").split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
//   if (!path || path === "/") return "/";
//   return path.replace(/\/$/, "");
// };

// const humanize = (value) => String(value || "")
//   .replace(/\.(html?|aspx?)$/i, "")
//   .replace(/[-_]+/g, " ")
//   .replace(/\s+/g, " ")
//   .trim()
//   .replace(/\b\w/g, (letter) => letter.toUpperCase());

// const centerNameFromSlug = (value) => {
//   const slug = String(value || "").replace(/^experience-center-/, "");
//   const key = slug.toLowerCase();
//   return CENTER_NAMES[key] || humanize(slug);
// };

// const safeHeading = (value) => String(value || "").replace(/\s+/g, " ").trim();

// function resolveCityOrArea(path) {
//   const segment = path.split("/").filter(Boolean)[0] || "";

//   // Dwarka is managed as a sub-city page and belongs under the Delhi city page.
//   if (segment === "interior-designers-in-dwarka") {
//     return {
//       items: [
//         HOME_ITEM,
//         { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
//         { label: "Dwarka Delhi" },
//       ],
//       usePageHeading: false,
//     };
//   }

//   // Area pages use the matching city URL as the parent, not a generic Services link.
//   for (const city of CITY_ROUTES) {
//     if (path === city.path) {
//       return { items: [HOME_ITEM, { label: city.label }], usePageHeading: false };
//     }
//     if (segment.startsWith(`${city.path.slice(1)}-`)) {
//       const locality = segment.slice(city.path.slice(1).length + 1);
//       return {
//         items: [
//           HOME_ITEM,
//           { label: city.label, href: city.path },
//           { label: `${humanize(locality)} ${city.city}` },
//         ],
//         usePageHeading: false,
//       };
//     }
//   }

//   // Legacy/singular area URL forms, e.g. /interior-designer-in-sector-150-noida.
//   const singularArea = segment.match(/^interior-designers?-in-(.+)-(noida|greater-noida|ghaziabad|faridabad|gurgaon|delhi)$/i);
//   if (singularArea) {
//     const cityKey = singularArea[2].toLowerCase();
//     const city = CITY_ROUTES.find((entry) => {
//       if (cityKey === "gurgaon") return entry.city === "Gurgaon";
//       return entry.city.toLowerCase().replace(/\s+/g, "-") === cityKey;
//     });
//     if (city) {
//       return {
//         items: [HOME_ITEM, { label: city.label, href: city.path }, { label: `${humanize(singularArea[1])} ${city.city}` }],
//         usePageHeading: false,
//       };
//     }
//   }

//   // A number of Ghaziabad area URLs place the city name at the end of the slug.
//   const ghaziabadArea = segment.match(/^interior-designers?-in-(.+)-ghaziabad$/i);
//   if (ghaziabadArea && ghaziabadArea[1] !== "ghaziabad") {
//     return {
//       items: [
//         HOME_ITEM,
//         { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
//         { label: `${humanize(ghaziabadArea[1])} Ghaziabad` },
//       ],
//       usePageHeading: false,
//     };
//   }

//   return null;
// }

// // function resolveExperienceCenter(path, segments) {
// //   const first = segments[0] || "";
// //   let centerSlug = "";
// //   let isGallery = false;

// //   if (first.startsWith("experience-center-") && first !== "experience-center") {
// //     centerSlug = first;
// //     isGallery = segments.includes("gallery");
// //   } else if (first === "experience-center" && segments[1]?.startsWith("experience-center-")) {
// //     centerSlug = segments[1];
// //     isGallery = segments.includes("gallery");
// //   } else if (first === "experience-center" && segments.length === 1) {
// //     return { items: [HOME_ITEM, { label: "Experience Centers" }], usePageHeading: false };
// //   }

// //   if (!centerSlug) return null;

// //   const city = centerNameFromSlug(centerSlug);
// //   const centerHref = first === "experience-center" ? `/${centerSlug}` : `/${centerSlug}`;
// //   const items = [
// //     HOME_ITEM,
// //     { label: "Experience Centers", href: "/experience-center" },
// //     { label: city, href: centerHref },
// //   ];
// //   if (isGallery) items.push({ label: "Gallery" });
// //   return { items, usePageHeading: isGallery };
// // }


// function resolveExperienceCenter(path, segments) {
//   const first = segments[0] || "";
//   let centerSlug = "";
//   let rest = []; // whatever follows the centre in the URL: a gallery / item page

//   if (first.startsWith("experience-center-")) {
//     centerSlug = first;
//     rest = segments.slice(1);
//   } else if (first === "experience-center" && segments[1]?.startsWith("experience-center-")) {
//     centerSlug = segments[1];
//     rest = segments.slice(2);
//   } else if (first === "experience-center" && segments.length === 1) {
//     return { items: [HOME_ITEM, { label: "Experience Centers" }], usePageHeading: false };
//   }

//   if (!centerSlug) return null;

//   const items = [
//     HOME_ITEM,
//     { label: `Experience Center ${centerNameFromSlug(centerSlug)}`, href: `/${centerSlug}` },
//   ];
//   const isItemPage = rest.length > 0;
//   if (isItemPage) {
//     const last = rest[rest.length - 1];
//     items.push({ label: last === "gallery" ? "Gallery" : humanize(last) });
//   }
//   return { items, usePageHeading: isItemPage };
// }

// function resolveGalleryRoute(path, segments) {
//   const galleryIndex = segments.findIndex((part) => part === "gallery" || part === "project-gallery");
//   if (galleryIndex < 0) return null;

//   const root = segments[0] || "";
//   const parentLabel = SECTION_LABELS[root] || humanize(root);
//   const parentHref = `/${root}`;
//   const items = [HOME_ITEM, { label: parentLabel, href: parentHref }];

//   if (root === "experience-center" && segments[1]?.startsWith("experience-center-")) {
//     items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
//     items.push({ label: centerNameFromSlug(segments[1]), href: `/${segments[1]}` });
//   } else if (root.startsWith("experience-center-")) {
//     items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
//     items.push({ label: centerNameFromSlug(root), href: `/${root}` });
//   }

//   items.push({ label: "Gallery" });
//   return { items, usePageHeading: true };
// }

// function resolveBreadcrumbs(pathname, pageHeading = "") {
//   const path = normalizePath(pathname);
//   if (path === "/" || path === "/home") return { items: [], usePageHeading: false };

//   const segments = path.split("/").filter(Boolean);
//   const first = segments[0] || "";
//   const heading = safeHeading(pageHeading);

//   if (first === "blog" && segments[1] === "category" && segments[2]) {
//     return {
//       items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: humanize(segments[2]) }],
//       usePageHeading: false,
//     };
//   }
//   if (first === "blog" && segments[1]) {
//     return {
//       items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: heading || humanize(segments[1]) }],
//       usePageHeading: true,
//     };
//   }

//   const cityOrArea = resolveCityOrArea(path);
//   if (cityOrArea) return cityOrArea;

//   const experienceCenter = resolveExperienceCenter(path, segments);
//   if (experienceCenter) {
//     if (experienceCenter.usePageHeading && heading) {
//       const items = experienceCenter.items.slice();
//       items[items.length - 1] = { ...items[items.length - 1], label: heading };
//       return { items, usePageHeading: false };
//     }
//     return experienceCenter;
//   }

//   const gallery = resolveGalleryRoute(path, segments);
//   if (gallery) {
//     if (heading) {
//       const items = gallery.items.slice();
//       items[items.length - 1] = { ...items[items.length - 1], label: heading };
//       return { items, usePageHeading: false };
//     }
//     return gallery;
//   }

//   if (first === "services-detail") {
//     return { items: [HOME_ITEM, { label: "Services", href: "/services" }, { label: heading || "Interior Design Services" }], usePageHeading: true };
//   }

//   // CMS basic pages live under /p/<slug>; "p" is not a real section.
//   if (first === "p" && segments[1]) {
//     return { items: [HOME_ITEM, { label: heading || humanize(segments[1]) }], usePageHeading: true };
//   }

//   const sectionLabel = SECTION_LABELS[first] || humanize(first);
//   if (segments.length === 1) {
//     return { items: [HOME_ITEM, { label: heading || sectionLabel }], usePageHeading: true };
//   }

//   return {
//     items: [HOME_ITEM, { label: sectionLabel, href: `/${first}` }, { label: heading || humanize(segments[segments.length - 1]) }],
//     usePageHeading: true,
//   };
// }

// function getVisiblePageHeading() {
//   if (typeof document === "undefined") return "";
//   const main = document.querySelector("main");
//   const heading = main?.querySelector("h1")
//     || main?.querySelector("h2")
//     || main?.querySelector("h3")
//     || main?.querySelector("h4")
//     || main?.querySelector("h5")
//     || main?.querySelector("h6");
//   return safeHeading(heading?.textContent);
// }

// export default function Breadcrumbs({ items: suppliedItems }) {
//   const pathname = usePathname() || "/";
//   const hasSuppliedItems = Array.isArray(suppliedItems) && suppliedItems.length > 0;
//   const [pageHeading, setPageHeading] = useState("");

//   useEffect(() => {
//     if (hasSuppliedItems) return;
//     setPageHeading(getVisiblePageHeading());
//   }, [pathname, hasSuppliedItems]);

//   const breadcrumbItems = useMemo(() => {
//     const rawItems = hasSuppliedItems
//       ? suppliedItems
//       : resolveBreadcrumbs(pathname, pageHeading).items;
//     if (!Array.isArray(rawItems) || rawItems.length === 0) return [];
//     const normalized = rawItems
//       .filter((item) => item && safeHeading(item.label))
//       .map((item) => ({ label: safeHeading(item.label), href: item.href || "" }));
//     if (!normalized.length) return [];
//     if (normalized[0].label.toLowerCase() !== "home") normalized.unshift(HOME_ITEM);
//     return normalized;
//   }, [hasSuppliedItems, suppliedItems, pathname, pageHeading]);

//   if (!breadcrumbItems.length) return null;

//   const structuredData = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: breadcrumbItems.map((item, index) => ({
//       "@type": "ListItem",
//       position: index + 1,
//       name: item.label,
//       // Google allows the last item to have no URL. usePathname() can be the internal
//       // rewritten path during server rendering, so it is not used here.
//       ...(item.href ? { item: new URL(item.href, SITE_URL).toString() } : {}),
//     })),
//   };

//   return (
//     <>
//       <nav className="hc-breadcrumbs" aria-label="Breadcrumb">
//         <div className="container hc-breadcrumbs__container">
//           <ol className="hc-breadcrumbs__list">
//             {breadcrumbItems.map((item, index) => {
//               const isCurrent = index === breadcrumbItems.length - 1;
//               return (
//                 <li className="hc-breadcrumbs__item" key={`${item.label}-${index}`}>
//                   {isCurrent ? (
//                     <span aria-current="page">{item.label}</span>
//                   ) : (
//                     <Link href={item.href || "/"} prefetch={false}>{item.label}</Link>
//                   )}
//                 </li>
//               );
//             })}
//           </ol>
//         </div>
//       </nav>
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
//       />
//     </>
//   );
// }





"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { applyFooterCity, fetchFooterAreaLinks } from "@/utils/breadcrumbCity";

const SITE_URL = "https://hcinterior.in";
const HOME_ITEM = { label: "Home", href: "/" };

const CITY_ROUTES = [
  { path: "/interior-designers-in-noida", city: "Noida", label: "Interior Designers in Noida" },
  { path: "/interior-designers-in-greater-noida", city: "Greater Noida", label: "Interior Designers in Greater Noida" },
  { path: "/interior-designers-in-delhi", city: "Delhi", label: "Interior Designers in Delhi" },
  { path: "/interior-designers-in-gurgaon", city: "Gurgaon", label: "Interior Designers in Gurgaon" },
  { path: "/best-interior-designers-in-faridabad", city: "Faridabad", label: "Interior Designers in Faridabad" },
  { path: "/interior-designers-in-ghaziabad", city: "Ghaziabad", label: "Interior Designers in Ghaziabad" },
  { path: "/interior-designers-in-manesar", city: "Manesar", label: "Interior Designers in Manesar" },
];

const SECTION_LABELS = {
  about: "About Us",
  "about-us": "About Us",
  "award-gallery": "Awards",
  awards: "Awards",
  blog: "Blog",
  career: "Career",
  contact: "Contact",
  "design-idea": "Design Ideas",
  "designer-choice": "Designer Choice",
  experience: "Experience Centers",
  "experience-center": "Experience Centers",
  "experience-center-faridabad": "Experience Centers",
  "experience-center-gurugram": "Experience Centers",
  "experience-center-new-delhi": "Experience Centers",
  "experience-center-noida": "Experience Centers",
  "experience-center-noida-extension": "Experience Centers",
  faq: "FAQs",
  furniture: "Furniture",
  gallery: "Gallery",
  "how-its-works": "How It Works",
  "home-interior": "Home Interior",
  "interior-inner": "Interior Design",
  "letest-video-project": "Latest Video Projects",
  "living-room": "Living Room Designs",
  "luxury-projects": "Luxury Projects",
  "portfolio": "Portfolio",
  product: "Products",
  "ready-togo-design": "Ready to Go Designs",
  "reallife-portfolio": "Real Life Projects",
  "reclaimed-wood": "Reclaimed Wood Furniture",
  rattan: "Rattan Furniture",
  "residential-projects": "Residential Projects",
  services: "Services",
  "spacesaving-furniture": "Space Saving Furniture",
  "sustainable-furniture": "Sustainable Furniture",
  team: "Our Team",
  wallpaper: "Wallpaper",
  "what-we-offer": "What We Offer",
};

const CENTER_NAMES = {
  faridabad: "Faridabad",
  gurugram: "Gurugram",
  "new-delhi": "New Delhi",
  noida: "Noida",
  "noida-extension": "Noida Extension",
};

const normalizePath = (value) => {
  const path = String(value || "/").split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
  if (!path || path === "/") return "/";
  return path.replace(/\/$/, "");
};

const humanize = (value) => String(value || "")
  .replace(/\.(html?|aspx?)$/i, "")
  .replace(/[-_]+/g, " ")
  .replace(/\s+/g, " ")
  .trim()
  .replace(/\b\w/g, (letter) => letter.toUpperCase());

const centerNameFromSlug = (value) => {
  const slug = String(value || "").replace(/^experience-center-/, "");
  const key = slug.toLowerCase();
  return CENTER_NAMES[key] || humanize(slug);
};

const safeHeading = (value) => String(value || "").replace(/\s+/g, " ").trim();

function resolveCityOrArea(path) {
  const segment = path.split("/").filter(Boolean)[0] || "";

  // Dwarka is managed as a sub-city page and belongs under the Delhi city page.
  if (segment === "interior-designers-in-dwarka") {
    return {
      items: [
        HOME_ITEM,
        { label: "Interior Designers in Delhi", href: "/interior-designers-in-delhi" },
        { label: "Dwarka Delhi" },
      ],
      usePageHeading: false,
    };
  }

  // Area pages use the matching city URL as the parent, not a generic Services link.
  for (const city of CITY_ROUTES) {
    if (path === city.path) {
      return { items: [HOME_ITEM, { label: city.label }], usePageHeading: false };
    }
    if (segment.startsWith(`${city.path.slice(1)}-`)) {
      const locality = segment.slice(city.path.slice(1).length + 1);
      return {
        items: [
          HOME_ITEM,
          { label: city.label, href: city.path },
          { label: `${humanize(locality)} ${city.city}` },
        ],
        usePageHeading: false,
      };
    }
  }

  // Legacy/singular area URL forms, e.g. /interior-designer-in-sector-150-noida.
  const singularArea = segment.match(/^interior-designers?-in-(.+)-(noida|greater-noida|ghaziabad|faridabad|gurgaon|delhi)$/i);
  if (singularArea) {
    const cityKey = singularArea[2].toLowerCase();
    const city = CITY_ROUTES.find((entry) => {
      if (cityKey === "gurgaon") return entry.city === "Gurgaon";
      return entry.city.toLowerCase().replace(/\s+/g, "-") === cityKey;
    });
    if (city) {
      return {
        items: [HOME_ITEM, { label: city.label, href: city.path }, { label: `${humanize(singularArea[1])} ${city.city}` }],
        usePageHeading: false,
      };
    }
  }

  // A number of Ghaziabad area URLs place the city name at the end of the slug.
  const ghaziabadArea = segment.match(/^interior-designers?-in-(.+)-ghaziabad$/i);
  if (ghaziabadArea && ghaziabadArea[1] !== "ghaziabad") {
    return {
      items: [
        HOME_ITEM,
        { label: "Interior Designers in Ghaziabad", href: "/interior-designers-in-ghaziabad" },
        { label: `${humanize(ghaziabadArea[1])} Ghaziabad` },
      ],
      usePageHeading: false,
    };
  }

  return null;
}

// function resolveExperienceCenter(path, segments) {
//   const first = segments[0] || "";
//   let centerSlug = "";
//   let isGallery = false;

//   if (first.startsWith("experience-center-") && first !== "experience-center") {
//     centerSlug = first;
//     isGallery = segments.includes("gallery");
//   } else if (first === "experience-center" && segments[1]?.startsWith("experience-center-")) {
//     centerSlug = segments[1];
//     isGallery = segments.includes("gallery");
//   } else if (first === "experience-center" && segments.length === 1) {
//     return { items: [HOME_ITEM, { label: "Experience Centers" }], usePageHeading: false };
//   }

//   if (!centerSlug) return null;

//   const city = centerNameFromSlug(centerSlug);
//   const centerHref = first === "experience-center" ? `/${centerSlug}` : `/${centerSlug}`;
//   const items = [
//     HOME_ITEM,
//     { label: "Experience Centers", href: "/experience-center" },
//     { label: city, href: centerHref },
//   ];
//   if (isGallery) items.push({ label: "Gallery" });
//   return { items, usePageHeading: isGallery };
// }


function resolveExperienceCenter(path, segments) {
  const first = segments[0] || "";
  let centerSlug = "";
  let rest = []; // whatever follows the centre in the URL: a gallery / item page

  if (first.startsWith("experience-center-")) {
    centerSlug = first;
    rest = segments.slice(1);
  } else if (first === "experience-center" && segments[1]?.startsWith("experience-center-")) {
    centerSlug = segments[1];
    rest = segments.slice(2);
  } else if (first === "experience-center" && segments.length === 1) {
    return { items: [HOME_ITEM, { label: "Experience Centers" }], usePageHeading: false };
  }

  if (!centerSlug) return null;

  const items = [
    HOME_ITEM,
    { label: `Experience Center ${centerNameFromSlug(centerSlug)}`, href: `/${centerSlug}` },
  ];
  const isItemPage = rest.length > 0;
  if (isItemPage) {
    const last = rest[rest.length - 1];
    items.push({ label: last === "gallery" ? "Gallery" : humanize(last) });
  }
  return { items, usePageHeading: isItemPage };
}

function resolveGalleryRoute(path, segments) {
  const galleryIndex = segments.findIndex((part) => part === "gallery" || part === "project-gallery");
  if (galleryIndex < 0) return null;

  const root = segments[0] || "";
  const parentLabel = SECTION_LABELS[root] || humanize(root);
  const parentHref = `/${root}`;
  const items = [HOME_ITEM, { label: parentLabel, href: parentHref }];

  if (root === "experience-center" && segments[1]?.startsWith("experience-center-")) {
    items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
    items.push({ label: centerNameFromSlug(segments[1]), href: `/${segments[1]}` });
  } else if (root.startsWith("experience-center-")) {
    items.splice(1, 1, { label: "Experience Centers", href: "/experience-center" });
    items.push({ label: centerNameFromSlug(root), href: `/${root}` });
  }

  items.push({ label: "Gallery" });
  return { items, usePageHeading: true };
}

function resolveBreadcrumbs(pathname, pageHeading = "") {
  const path = normalizePath(pathname);
  if (path === "/" || path === "/home") return { items: [], usePageHeading: false };

  const segments = path.split("/").filter(Boolean);
  const first = segments[0] || "";
  const heading = safeHeading(pageHeading);

  if (first === "blog" && segments[1] === "category" && segments[2]) {
    return {
      items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: humanize(segments[2]) }],
      usePageHeading: false,
    };
  }
  if (first === "blog" && segments[1]) {
    return {
      items: [HOME_ITEM, { label: "Blog", href: "/blog" }, { label: heading || humanize(segments[1]) }],
      usePageHeading: true,
    };
  }

  const cityOrArea = resolveCityOrArea(path);
  if (cityOrArea) return cityOrArea;

  const experienceCenter = resolveExperienceCenter(path, segments);
  if (experienceCenter) {
    if (experienceCenter.usePageHeading && heading) {
      const items = experienceCenter.items.slice();
      items[items.length - 1] = { ...items[items.length - 1], label: heading };
      return { items, usePageHeading: false };
    }
    return experienceCenter;
  }

  const gallery = resolveGalleryRoute(path, segments);
  if (gallery) {
    if (heading) {
      const items = gallery.items.slice();
      items[items.length - 1] = { ...items[items.length - 1], label: heading };
      return { items, usePageHeading: false };
    }
    return gallery;
  }

  if (first === "services-detail") {
    return { items: [HOME_ITEM, { label: "Services", href: "/services" }, { label: heading || "Interior Design Services" }], usePageHeading: true };
  }

  // CMS basic pages live under /p/<slug>; "p" is not a real section.
  if (first === "p" && segments[1]) {
    return { items: [HOME_ITEM, { label: heading || humanize(segments[1]) }], usePageHeading: true };
  }

  const sectionLabel = SECTION_LABELS[first] || humanize(first);
  if (segments.length === 1) {
    return { items: [HOME_ITEM, { label: heading || sectionLabel }], usePageHeading: true };
  }

  return {
    items: [HOME_ITEM, { label: sectionLabel, href: `/${first}` }, { label: heading || humanize(segments[segments.length - 1]) }],
    usePageHeading: true,
  };
}

function getVisiblePageHeading() {
  if (typeof document === "undefined") return "";
  const main = document.querySelector("main");
  const heading = main?.querySelector("h1")
    || main?.querySelector("h2")
    || main?.querySelector("h3")
    || main?.querySelector("h4")
    || main?.querySelector("h5")
    || main?.querySelector("h6");
  return safeHeading(heading?.textContent);
}

export default function Breadcrumbs({ items: suppliedItems }) {
  const pathname = usePathname() || "/";
  const hasSuppliedItems = Array.isArray(suppliedItems) && suppliedItems.length > 0;
  const [pageHeading, setPageHeading] = useState("");

  // Galleries load their title after the first render, so keep watching for it
  useEffect(() => {
    if (hasSuppliedItems) return undefined;
    const read = () => setPageHeading(getVisiblePageHeading());
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.querySelector("main") || document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [pathname, hasSuppliedItems]);

  // Serving-area pages take their parent city from the footer groups
  const [areaLinks, setAreaLinks] = useState([]);
  const isAreaPage = /interior-(designer|decorator)/i.test(pathname) && !pathname.startsWith("/blog");
  useEffect(() => {
    if (hasSuppliedItems || !isAreaPage) return undefined;
    let alive = true;
    fetchFooterAreaLinks().then((links) => alive && setAreaLinks(links));
    return () => {
      alive = false;
    };
  }, [hasSuppliedItems, isAreaPage]);

  const breadcrumbItems = useMemo(() => {
    const rawItems = hasSuppliedItems
      ? suppliedItems
      : applyFooterCity(pathname, resolveBreadcrumbs(pathname, pageHeading).items, areaLinks, CITY_ROUTES);
    if (!Array.isArray(rawItems) || rawItems.length === 0) return [];
    const normalized = rawItems
      .filter((item) => item && safeHeading(item.label))
      .map((item) => ({ label: safeHeading(item.label), href: item.href || "" }));
    if (!normalized.length) return [];
    if (normalized[0].label.toLowerCase() !== "home") normalized.unshift(HOME_ITEM);
    return normalized;
  }, [hasSuppliedItems, suppliedItems, pathname, pageHeading, areaLinks]);

  if (!breadcrumbItems.length) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      // Google allows the last item to have no URL. usePathname() can be the internal
      // rewritten path during server rendering, so it is not used here.
      ...(item.href ? { item: new URL(item.href, SITE_URL).toString() } : {}),
    })),
  };

  return (
    <>
      <nav className="hc-breadcrumbs" aria-label="Breadcrumb">
        <div className="container hc-breadcrumbs__container">
          <ol className="hc-breadcrumbs__list">
            {breadcrumbItems.map((item, index) => {
              const isCurrent = index === breadcrumbItems.length - 1;
              return (
                <li className="hc-breadcrumbs__item" key={`${item.label}-${index}`}>
                  {isCurrent ? (
                    <span aria-current="page">{item.label}</span>
                  ) : (
                    <Link href={item.href || "/"} prefetch={false}>{item.label}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}