// // // "use client";
// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { createPortal } from "react-dom";
// // // import { useSelector } from "react-redux";
// // // import { toast } from "react-toastify";
// // // import api from "@/utils/api";
// // // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // // import { SITE_URL } from "@/utils/seoHelpers";
// // // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// // // /**
// // //  * "Manage SEO" button for every CMS screen that edits one public page.
// // //  *
// // //  * It opens the SAME GlobalSeoForm used in cms/seo_tag, right here on the CMS
// // //  * screen (no navigation), and saves through the SAME /seo-tag endpoints
// // //  * (GET list -> PATCH /seo-tag/:id when the route already has a row, else POST /seo-tag).
// // //  * The saved record therefore shows up in cms/seo_tag exactly like city / custom / blog pages.
// // //  *
// // //  * Usage:  <ManageSeoButton route="/about-us" />
// // //  */

// // // const normPath = (v) => {
// // //     let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// // //     if (!p.startsWith("/")) p = "/" + p;
// // //     if (p.length > 1) p = p.replace(/\/+$/, "");
// // //     return p;
// // // };

// // // export default function ManageSeoButton({ route, label = "Manage SEO", className = "btn btn-info text-white" }) {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canPublish } = getCmsAccess(user);

// // //     const [open, setOpen] = useState(false);
// // //     const [seoRow, setSeoRow] = useState(null);       // existing seo_tag row (null = will be created)
// // //     const [seoFormData, setSeoFormData] = useState(null);
// // //     const [mounted, setMounted] = useState(false);

// // //     const path = normPath(route);

// // //     useEffect(() => { setMounted(true); }, []);

// // //     const close = useCallback(() => setOpen(false), []);

// // //     // lock page scroll + Esc to close while the modal is open
// // //     useEffect(() => {
// // //         if (!open) return undefined;
// // //         document.body.classList.add("modal-open");
// // //         const onKey = (e) => { if (e.key === "Escape") close(); };
// // //         window.addEventListener("keydown", onKey);
// // //         return () => {
// // //             document.body.classList.remove("modal-open");
// // //             window.removeEventListener("keydown", onKey);
// // //         };
// // //     }, [open, close]);

// // //     const handleOpen = async () => {
// // //         setSeoRow(null);
// // //         setSeoFormData(null);
// // //         setOpen(true);

// // //         try {
// // //             const token = authToken || localStorage.getItem("token");
// // //             const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${token}` } });
// // //             // the row the website reads: newest active match, else newest match
// // //             const match = (Array.isArray(data) ? data : [])
// // //                 .filter((r) => normPath(r.page_name) === path)
// // //                 .sort((x, y) =>
// // //                     (y.status === "active") - (x.status === "active") ||
// // //                     new Date(y.updated_at) - new Date(x.updated_at) ||
// // //                     y.id - x.id)[0];

// // //             if (match) {
// // //                 setSeoRow(match);
// // //                 const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// // //                 if (!canPublish && match.status === "active") {
// // //                     toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// // //                 }
// // //                 setSeoFormData({ ...match, status: nextStatus });
// // //                 return;
// // //             }
// // //         } catch (err) {
// // //             toast.error(err.response?.data?.message || "Could not load SEO data. Please try again.");
// // //             setOpen(false);
// // //             return;
// // //         }

// // //         // No seo_tag row yet: start a fresh record for this route
// // //         setSeoFormData({
// // //             page_name: path,
// // //             canonical_url: `${SITE_URL}${path === "/" ? "" : path}`,
// // //             status: canPublish ? "active" : "inactive",
// // //         });
// // //     };

// // //     const handleSeoSubmit = async (formattedData) => {
// // //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// // //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// // //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// // //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// // //         try {
// // //             const token = authToken || localStorage.getItem("token");
// // //             const headers = { Authorization: `Bearer ${token}` };

// // //             // Route Path is always the page this CMS screen belongs to
// // //             const payload = { ...formattedData, page_name: seoRow?.page_name || path };
// // //             if (!canPublish && payload.status === "active") {
// // //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// // //             }

// // //             if (seoRow) {
// // //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// // //             } else {
// // //                 const created = await api.post("/seo-tag", payload, { headers });
// // //                 setSeoRow(created.data);
// // //             }

// // //             toast.success("SEO saved.");
// // //             close();
// // //         } catch (error) {
// // //             const msg = error.response?.data?.message;
// // //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg || "Error saving SEO.");
// // //         }
// // //     };

// // //     // no known public route for this screen (e.g. unknown type in the URL) -> show nothing
// // //     if (!route) return null;

// // //     return (
// // //         <>
// // //             <button type="button" className={className} onClick={handleOpen}>
// // //                 {label}
// // //             </button>

// // //             {mounted && open && createPortal(
// // //                 <>
// // //                     <div
// // //                         className="modal fade show d-block"
// // //                         tabIndex="-1"
// // //                         role="dialog"
// // //                         aria-modal="true"
// // //                         style={{ overflowY: "auto", zIndex: 1055 }}
// // //                     >
// // //                         <div className="modal-dialog modal-lg">
// // //                             <div className="modal-content border-0 shadow">
// // //                                 <div className="modal-header bg-info text-white">
// // //                                     <h5 className="modal-title fw-bold">Search Engine Optimization (SEO)</h5>
// // //                                     <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={close}></button>
// // //                                 </div>
// // //                                 <div className="modal-body p-4">
// // //                                     <div className="alert alert-light border small py-2">
// // //                                         SEO for <strong>{path}</strong>. Saved records appear in Global SEO Tags.
// // //                                     </div>
// // //                                     {seoFormData ? (
// // //                                         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// // //                                     ) : (
// // //                                         <div className="text-center py-4">Loading...</div>
// // //                                     )}
// // //                                 </div>
// // //                             </div>
// // //                         </div>
// // //                     </div>
// // //                     <div className="modal-backdrop fade show" style={{ zIndex: 1050 }}></div>
// // //                 </>,
// // //                 document.body
// // //             )}
// // //         </>
// // //     );
// // // }




// // "use client";
// // import React, { useState, useEffect, useCallback } from "react";
// // import { createPortal } from "react-dom";
// // import { useSelector } from "react-redux";
// // import { toast } from "react-toastify";
// // import api from "@/utils/api";
// // import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// // import { SITE_URL } from "@/utils/seoHelpers";
// // import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// // /**
// //  * "Manage SEO" button for every CMS screen that edits one public page.
// //  *
// //  * It opens the SAME GlobalSeoForm used in cms/seo_tag, right here on the CMS
// //  * screen (no navigation), and saves through the SAME /seo-tag endpoints
// //  * (GET list -> PATCH /seo-tag/:id when the route already has a row, else POST /seo-tag).
// //  * The saved record therefore shows up in cms/seo_tag exactly like city / custom / blog pages.
// //  *
// //  * Usage:  <ManageSeoButton route="/about-us" />
// //  */

// // const normPath = (v) => {
// //     let p = String(v || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?hcinterior\.in/, "").split(/[?#]/)[0];
// //     if (!p.startsWith("/")) p = "/" + p;
// //     if (p.length > 1) p = p.replace(/\/+$/, "");
// //     return p;
// // };

// // export default function ManageSeoButton({ route, label = "Manage SEO", className = "btn btn-info text-white", defaults }) {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canPublish } = getCmsAccess(user);

// //     const [open, setOpen] = useState(false);
// //     const [seoRow, setSeoRow] = useState(null);       // existing seo_tag row (null = will be created)
// //     const [seoFormData, setSeoFormData] = useState(null);
// //     const [mounted, setMounted] = useState(false);

// //     const path = normPath(route);

// //     useEffect(() => { setMounted(true); }, []);

// //     const close = useCallback(() => setOpen(false), []);

// //     // lock page scroll + Esc to close while the modal is open
// //     useEffect(() => {
// //         if (!open) return undefined;
// //         document.body.classList.add("modal-open");
// //         const onKey = (e) => { if (e.key === "Escape") close(); };
// //         window.addEventListener("keydown", onKey);
// //         return () => {
// //             document.body.classList.remove("modal-open");
// //             window.removeEventListener("keydown", onKey);
// //         };
// //     }, [open, close]);

// //     const handleOpen = async () => {
// //         setSeoRow(null);
// //         setSeoFormData(null);
// //         setOpen(true);

// //         try {
// //             const token = authToken || localStorage.getItem("token");
// //             const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${token}` } });
// //             // the row the website reads: newest active match, else newest match
// //             const match = (Array.isArray(data) ? data : [])
// //                 .filter((r) => normPath(r.page_name) === path)
// //                 .sort((x, y) =>
// //                     (y.status === "active") - (x.status === "active") ||
// //                     new Date(y.updated_at) - new Date(x.updated_at) ||
// //                     y.id - x.id)[0];

// //             if (match) {
// //                 setSeoRow(match);
// //                 const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
// //                 if (!canPublish && match.status === "active") {
// //                     toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
// //                 }
// //                 setSeoFormData({ ...match, page_name: path === "/404" ? path : match.page_name, status: nextStatus });
// //                 return;
// //             }
// //         } catch (err) {
// //             toast.error(err.response?.data?.message || "Could not load SEO data. Please try again.");
// //             setOpen(false);
// //             return;
// //         }

// //         // No seo_tag row yet: start a fresh record for this route
// //         setSeoFormData({
// //             page_name: path,
// //             canonical_url: `${SITE_URL}${path === "/" ? "" : path}`,
// //             status: canPublish ? "active" : "inactive",
// //             ...defaults, // optional starting values for a new record
// //         });
// //     };

// //     const handleSeoSubmit = async (formattedData) => {
// //         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
// //         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
// //         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
// //         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

// //         try {
// //             const token = authToken || localStorage.getItem("token");
// //             const headers = { Authorization: `Bearer ${token}` };

// //             // Route Path is always the page this CMS screen belongs to
// //             const payload = { ...formattedData, page_name: path === "/404" ? path : seoRow?.page_name || path };
// //             if (!canPublish && payload.status === "active") {
// //                 toast.info(getPublishWorkflowMessage("This SEO record"));
// //             }

// //             if (seoRow) {
// //                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
// //             } else {
// //                 const created = await api.post("/seo-tag", payload, { headers });
// //                 setSeoRow(created.data);
// //             }

// //             toast.success("SEO saved.");
// //             close();
// //         } catch (error) {
// //             const msg = error.response?.data?.message;
// //             toast.error(Array.isArray(msg) ? msg.join(", ") : msg || "Error saving SEO.");
// //         }
// //     };

// //     // no known public route for this screen (e.g. unknown type in the URL) -> show nothing
// //     if (!route) return null;

// //     return (
// //         <>
// //             <button type="button" className={className} onClick={handleOpen}>
// //                 {label}
// //             </button>

// //             {mounted && open && createPortal(
// //                 <>
// //                     <div
// //                         className="modal fade show d-block"
// //                         tabIndex="-1"
// //                         role="dialog"
// //                         aria-modal="true"
// //                         style={{ overflowY: "auto", zIndex: 1055 }}
// //                     >
// //                         <div className="modal-dialog modal-lg">
// //                             <div className="modal-content border-0 shadow">
// //                                 <div className="modal-header bg-info text-white">
// //                                     <h5 className="modal-title fw-bold">Search Engine Optimization (SEO)</h5>
// //                                     <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={close}></button>
// //                                 </div>
// //                                 <div className="modal-body p-4">
// //                                     <div className="alert alert-light border small py-2">
// //                                         SEO for <strong>{path}</strong>. Saved records appear in Global SEO Tags.
// //                                     </div>
// //                                     {seoFormData ? (
// //                                         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
// //                                     ) : (
// //                                         <div className="text-center py-4">Loading...</div>
// //                                     )}
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>
// //                     <div className="modal-backdrop fade show" style={{ zIndex: 1050 }}></div>
// //                 </>,
// //                 document.body
// //             )}
// //         </>
// //     );
// // }




// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import { createPortal } from "react-dom";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import api from "@/utils/api";
// import GlobalSeoForm from "@/app/components/GlobalSeoForm";
// import { SITE_URL } from "@/utils/seoHelpers";
// import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";

// /**
//  * "Manage SEO" button for every CMS screen that edits one public page.
//  *
//  * It opens the SAME GlobalSeoForm used in cms/seo_tag, right here on the CMS
//  * screen (no navigation), and saves through the SAME /seo-tag endpoints
//  * (GET list -> PATCH /seo-tag/:id when the route already has a row, else POST /seo-tag).
//  * The saved record therefore shows up in cms/seo_tag exactly like city / custom / blog pages.
//  *
//  * Usage:  <ManageSeoButton route="/about-us" />
//  */

// // keepQuery: "/design-idea/gallery?id=999" must stay separate from "/design-idea/gallery"
// export const seoPathKey = (v, keepQuery = false) => {
//     const [raw, ...query] = String(v || "").trim().toLowerCase()
//         .replace(/^https?:\/\/(www\.)?hcinterior\.in/, "")
//         .split("#")[0]
//         .split("?");
//     let p = raw.startsWith("/") ? raw : "/" + raw;
//     if (p.length > 1) p = p.replace(/\/+$/, "");
//     return keepQuery && query.length ? `${p}?${query.join("?")}` : p;
// };

// // export default function ManageSeoButton({ route, label = "Manage SEO", className = "btn btn-info text-white", defaults, keepQuery = false, note, onSaved }) {

// export default function ManageSeoButton({ route, resolveRoute, label = "Manage SEO", className = "btn btn-info text-white", defaults, keepQuery = false, note, onSaved }) {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canPublish } = getCmsAccess(user);

//     const [open, setOpen] = useState(false);
//     const [seoRow, setSeoRow] = useState(null);       // existing seo_tag row (null = will be created)
//     const [seoFormData, setSeoFormData] = useState(null);
//     const [mounted, setMounted] = useState(false);

//     // const path = seoPathKey(route, keepQuery);

//         // filled on open when the URL has to be looked up (gallery items)
//     const [resolvedPath, setResolvedPath] = useState(null);
//     const path = resolvedPath || seoPathKey(route, keepQuery);

//     useEffect(() => { setMounted(true); }, []);

//     const close = useCallback(() => setOpen(false), []);

//     // lock page scroll + Esc to close while the modal is open
//     useEffect(() => {
//         if (!open) return undefined;
//         document.body.classList.add("modal-open");
//         const onKey = (e) => { if (e.key === "Escape") close(); };
//         window.addEventListener("keydown", onKey);
//         return () => {
//             document.body.classList.remove("modal-open");
//             window.removeEventListener("keydown", onKey);
//         };
//     }, [open, close]);

//     // const handleOpen = async () => {
//     //     setSeoRow(null);
//     //     setSeoFormData(null);
//     //     setOpen(true);

//     //     try {
//     //         const token = authToken || localStorage.getItem("token");
//     //         const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${token}` } });
//     //         // the row the website reads: newest active match, else newest match
//     //         const match = (Array.isArray(data) ? data : [])
//     //             .filter((r) => seoPathKey(r.page_name, keepQuery) === path)
//     //             .sort((x, y) =>
//     //                 (y.status === "active") - (x.status === "active") ||
//     //                 new Date(y.updated_at) - new Date(x.updated_at) ||
//     //                 y.id - x.id)[0];

//     //         if (match) {
//     //             setSeoRow(match);
//     //             const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
//     //             if (!canPublish && match.status === "active") {
//     //                 toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
//     //             }
//     //             setSeoFormData({ ...match, page_name: keepQuery || path === "/404" ? path : match.page_name, status: nextStatus });
//     //             return;
//     //         }
//     //     } catch (err) {
//     //         toast.error(err.response?.data?.message || "Could not load SEO data. Please try again.");
//     //         setOpen(false);
//     //         return;
//     //     }

//     //     // No seo_tag row yet: start a fresh record for this route
//     //     setSeoFormData({
//     //         page_name: path,
//     //         canonical_url: keepQuery ? path : `${SITE_URL}${path === "/" ? "" : path}`,
//     //         status: canPublish ? "active" : "inactive",
//     //         ...defaults, // optional starting values for a new record
//     //     });
//     // };


//         const handleOpen = async () => {
//         setSeoRow(null);
//         setSeoFormData(null);
//         setOpen(true);

//         let target = seoPathKey(route, keepQuery);
//         let aliases = []; // older URLs of the same page
//         try {
//             if (resolveRoute) {
//                 const resolved = await resolveRoute();
//                 target = resolved.route;
//                 aliases = resolved.aliases;
//                 setResolvedPath(target);
//             }
//             const keys = [target, ...aliases];
//             const rank = (r) => keys.indexOf(seoPathKey(r.page_name, keepQuery));

//             const token = authToken || localStorage.getItem("token");
//             const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${token}` } });
//             // active first, then the current URL before older ones, then newest
//             const match = (Array.isArray(data) ? data : [])
//                 .filter((r) => rank(r) >= 0)
//                 .sort((x, y) =>
//                     (y.status === "active") - (x.status === "active") ||
//                     rank(x) - rank(y) ||
//                     new Date(y.updated_at) - new Date(x.updated_at) ||
//                     y.id - x.id)[0];

//             if (match) {
//                 setSeoRow(match);
//                 const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
//                 if (!canPublish && match.status === "active") {
//                     toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
//                 }
//                 const oldCanonical = aliases.includes(seoPathKey(match.canonical_url, keepQuery));
//                 setSeoFormData({
//                     ...match,
//                     page_name: keepQuery || target === "/404" ? target : match.page_name,
//                     canonical_url: oldCanonical ? `${SITE_URL}${target}` : match.canonical_url,
//                     status: nextStatus,
//                 });
//                 return;
//             }
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Could not load SEO data. Please try again.");
//             setOpen(false);
//             return;
//         }

//         // No seo_tag row yet: start a fresh record for this route
//         setSeoFormData({
//             page_name: target,
//             canonical_url: keepQuery && !resolveRoute ? target : `${SITE_URL}${target === "/" ? "" : target}`,
//             status: canPublish ? "active" : "inactive",
//             ...defaults, // optional starting values for a new record
//         });
//     };

//     const handleSeoSubmit = async (formattedData) => {
//         if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
//         if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
//         if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
//         if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

//         try {
//             const token = authToken || localStorage.getItem("token");
//             const headers = { Authorization: `Bearer ${token}` };

//             // Route Path is always the page this CMS screen belongs to
//             const payload = { ...formattedData, page_name: keepQuery || path === "/404" ? path : seoRow?.page_name || path };
//             if (!canPublish && payload.status === "active") {
//                 toast.info(getPublishWorkflowMessage("This SEO record"));
//             }

//             if (seoRow) {
//                 await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
//             } else {
//                 const created = await api.post("/seo-tag", payload, { headers });
//                 setSeoRow(created.data);
//             }

//             toast.success("SEO saved.");
//             onSaved?.();
//             close();
//         } catch (error) {
//             const msg = error.response?.data?.message;
//             toast.error(Array.isArray(msg) ? msg.join(", ") : msg || "Error saving SEO.");
//         }
//     };

//     // no known public route for this screen (e.g. unknown type in the URL) -> show nothing
//     // if (!route) return null;

//         if (!route && !resolveRoute) return null;

//     return (
//         <>
//             <button type="button" className={className} onClick={handleOpen}>
//                 {label}
//             </button>

//             {mounted && open && createPortal(
//                 <>
//                     <div
//                         className="modal fade show d-block"
//                         tabIndex="-1"
//                         role="dialog"
//                         aria-modal="true"
//                         style={{ overflowY: "auto", zIndex: 1055 }}
//                     >
//                         <div className="modal-dialog modal-lg">
//                             <div className="modal-content border-0 shadow">
//                                 <div className="modal-header bg-info text-white">
//                                     <h5 className="modal-title fw-bold">Search Engine Optimization (SEO)</h5>
//                                     <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={close}></button>
//                                 </div>
//                                 <div className="modal-body p-4">
//                                     <div className="alert alert-light border small py-2">
//                                         {/* SEO for <strong>{path}</strong>. Saved records appear in Global SEO Tags. */}
//                                                                                 SEO for <strong>{seoFormData ? path : "this page"}</strong>. Saved records appear in Global SEO Tags.
//                                         {note && <div className="mt-1 text-danger">{note}</div>}
//                                     </div>
//                                     {seoFormData ? (
//                                         <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
//                                     ) : (
//                                         <div className="text-center py-4">Loading...</div>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="modal-backdrop fade show" style={{ zIndex: 1050 }}></div>
//                 </>,
//                 document.body
//             )}
//         </>
//     );
// }






"use client";
import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "@/utils/api";
import GlobalSeoForm from "@/app/components/GlobalSeoForm";
import { SITE_URL } from "@/utils/seoHelpers";
import { getCmsAccess, getPublishWorkflowMessage } from "@/utils/cmsAccess";
import { resolvePageSeoRoute } from "@/utils/gallerySeoRoute";

/**
 * "Manage SEO" button for every CMS screen that edits one public page.
 *
 * It opens the SAME GlobalSeoForm used in cms/seo_tag, right here on the CMS
 * screen (no navigation), and saves through the SAME /seo-tag endpoints
 * (GET list -> PATCH /seo-tag/:id when the route already has a row, else POST /seo-tag).
 * The saved record therefore shows up in cms/seo_tag exactly like city / custom / blog pages.
 *
 * Usage:  <ManageSeoButton route="/about-us" />
 */

// keepQuery: "/design-idea/gallery?id=999" must stay separate from "/design-idea/gallery"
export const seoPathKey = (v, keepQuery = false) => {
    const [raw, ...query] = String(v || "").trim().toLowerCase()
        .replace(/^https?:\/\/(www\.)?hcinterior\.in/, "")
        .split("#")[0]
        .split("?");
    let p = raw.startsWith("/") ? raw : "/" + raw;
    if (p.length > 1) p = p.replace(/\/+$/, "");
    return keepQuery && query.length ? `${p}?${query.join("?")}` : p;
};

export default function ManageSeoButton({ route, label = "Manage SEO", className = "btn btn-info text-white", defaults, keepQuery = false, note, onSaved, resolveRoute }) {
    const user = useSelector((state) => state.auth.user);
    const authToken = useSelector((state) => state.auth.authToken);
    const { canPublish } = getCmsAccess(user);

    const [open, setOpen] = useState(false);
    const [seoRow, setSeoRow] = useState(null);       // existing seo_tag row (null = will be created)
    const [seoFormData, setSeoFormData] = useState(null);
    const [mounted, setMounted] = useState(false);

    const [liveRoute, setLiveRoute] = useState(null); // current public URL, after slug / URL Changes

    const path = seoPathKey(liveRoute || route, keepQuery);

    useEffect(() => { setMounted(true); }, []);

    const close = useCallback(() => setOpen(false), []);

    // lock page scroll + Esc to close while the modal is open
    useEffect(() => {
        if (!open) return undefined;
        document.body.classList.add("modal-open");
        const onKey = (e) => { if (e.key === "Escape") close(); };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.classList.remove("modal-open");
            window.removeEventListener("keydown", onKey);
        };
    }, [open, close]);

    const handleOpen = async () => {
        setSeoRow(null);
        setSeoFormData(null);
        setLiveRoute(null);
        setOpen(true);

        let target; // { route: live URL, aliases: older URLs of the same page }
        try {
            target = resolveRoute
                ? await resolveRoute()
                : keepQuery ? { route, aliases: [] } : await resolvePageSeoRoute(route);
        } catch (err) {
            toast.error(err.response?.data?.message || "Could not find the current URL of this page. Please try again.");
            setOpen(false);
            return;
        }
        const path = seoPathKey(target.route, keepQuery);
        const keys = [path, ...target.aliases.map((a) => seoPathKey(a, keepQuery))];
        setLiveRoute(target.route);

        try {
            const token = authToken || localStorage.getItem("token");
            const { data } = await api.get("/seo-tag", { headers: { Authorization: `Bearer ${token}` } });
            // the row the website reads: newest active match, else newest match
            const match = (Array.isArray(data) ? data : [])
                .filter((r) => keys.includes(seoPathKey(r.page_name, keepQuery)))
                .sort((x, y) =>
                    keys.indexOf(seoPathKey(x.page_name, keepQuery)) - keys.indexOf(seoPathKey(y.page_name, keepQuery)) ||
                    (y.status === "active") - (x.status === "active") ||
                    new Date(y.updated_at) - new Date(x.updated_at) ||
                    y.id - x.id)[0];

            if (match) {
                setSeoRow(match);
                const nextStatus = !canPublish && match.status === "active" ? "inactive" : (match.status || "active");
                if (!canPublish && match.status === "active") {
                    toast.info("Editing an active SEO record will save it as inactive until an admin republishes it.");
                }
                // a record still on an older URL moves to the live one when saved
                const oldCanonical = match.canonical_url && keys.slice(1).includes(seoPathKey(match.canonical_url, keepQuery));
                setSeoFormData({
                    ...match,
                    page_name: path,
                    ...(oldCanonical && { canonical_url: `${SITE_URL}${path}` }),
                    status: nextStatus,
                });
                return;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Could not load SEO data. Please try again.");
            setOpen(false);
            return;
        }

        // No seo_tag row yet: start a fresh record for this route
        setSeoFormData({
            page_name: path,
            canonical_url: keepQuery ? path : `${SITE_URL}${path === "/" ? "" : path}`,
            status: canPublish ? "active" : "inactive",
            ...defaults, // optional starting values for a new record
        });
    };

    const handleSeoSubmit = async (formattedData) => {
        if ((formattedData.meta_title || "").length > 65) { toast.error("Meta title must be 65 characters or less."); return; }
        if ((formattedData.meta_description || "").length > 160) { toast.error("Meta description must be 160 characters or less."); return; }
        if ((formattedData.og_title || "").length > 65) { toast.error("OG title must be 65 characters or less."); return; }
        if ((formattedData.og_description || "").length > 200) { toast.error("OG description must be 200 characters or less."); return; }

        try {
            const token = authToken || localStorage.getItem("token");
            const headers = { Authorization: `Bearer ${token}` };

            // Route Path is always the page this CMS screen belongs to
            const payload = { ...formattedData, page_name: path };
            if (!canPublish && payload.status === "active") {
                toast.info(getPublishWorkflowMessage("This SEO record"));
            }

            if (seoRow) {
                await api.patch(`/seo-tag/${seoRow.id}`, payload, { headers });
            } else {
                const created = await api.post("/seo-tag", payload, { headers });
                setSeoRow(created.data);
            }

            toast.success("SEO saved.");
            onSaved?.();
            close();
        } catch (error) {
            const msg = error.response?.data?.message;
            toast.error(Array.isArray(msg) ? msg.join(", ") : msg || "Error saving SEO.");
        }
    };

    // no known public route for this screen (e.g. unknown type in the URL) -> show nothing
    if (!route && !resolveRoute) return null;

    return (
        <>
            <button type="button" className={className} onClick={handleOpen}>
                {label}
            </button>

            {mounted && open && createPortal(
                <>
                    <div
                        className="modal fade show d-block"
                        tabIndex="-1"
                        role="dialog"
                        aria-modal="true"
                        style={{ overflowY: "auto", zIndex: 1055 }}
                    >
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content border-0 shadow">
                                <div className="modal-header bg-info text-white">
                                    <h5 className="modal-title fw-bold">Search Engine Optimization (SEO)</h5>
                                    <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={close}></button>
                                </div>
                                <div className="modal-body p-4">
                                    <div className="alert alert-light border small py-2">
                                        SEO for <strong>{path}</strong>. Saved records appear in Global SEO Tags.
                                        {note && <div className="mt-1 text-danger">{note}</div>}
                                    </div>
                                    {seoFormData ? (
                                        <GlobalSeoForm initialData={seoFormData} onSubmit={handleSeoSubmit} canPublish={canPublish} lockPageName />
                                    ) : (
                                        <div className="text-center py-4">Loading...</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show" style={{ zIndex: 1050 }}></div>
                </>,
                document.body
            )}
        </>
    );
}
