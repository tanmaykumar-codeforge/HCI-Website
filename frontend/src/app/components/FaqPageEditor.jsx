// "use client";
// import { useCallback, useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import api from "@/utils/api";
// import { fetchPageMedia } from "@/utils/pageMedia";
// import { firstFaqRow, hasFaqContent, toFaqList } from "@/utils/faqHtml";
// import { buildFaqPageHtml } from "@/utils/faqPage";

// const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// // CMS > FAQs: the whole /faq page in one editor, saved as page_html on the "faq" content row
// export default function FaqPageEditor() {
//     const authToken = useSelector((state) => state.auth.authToken);
//     const [row, setRow] = useState(null);
//     const [html, setHtml] = useState("");
//     const [loaded, setLoaded] = useState(false);
//     const [saving, setSaving] = useState(false);

//     const load = useCallback(async () => {
//         const config = { headers: { Authorization: `Bearer ${authToken}` } };
//         try {
//             const [page, faqs, banner, media] = await Promise.all([
//                 api.get("/cms-content/faq", config),
//                 api.get("/cms-content/faqs", config),
//                 api.get("/cms-gallery-design/manage-banner?key=faq", config),
//                 fetchPageMedia("/faq"),
//             ]);
//             const saved = firstFaqRow(page.data);
//             setRow(saved);
//             setHtml(saved?.json_content?.page_html || buildFaqPageHtml({
//                 banner: banner.data,
//                 media,
//                 headingHtml: saved?.json_content?.heading_html,
//                 faqs: toFaqList(faqs.data),
//             }));
//             setLoaded(true);
//         } catch {
//             // editor stays closed, so a half-loaded page can never be saved
//             toast.error("Could not load the FAQ page. Please reload.");
//         }
//     }, [authToken]);

//     useEffect(() => {
//         load();
//     }, [load]);

//     const save = async (pageHtml, message) => {
//         setSaving(true);
//         const config = { headers: { Authorization: `Bearer ${authToken}` } };
//         const json_content = { ...(row?.json_content || {}), page_html: pageHtml };
//         try {
//             if (row?.id) {
//                 await api.patch(`/cms-content/${row.id}`, { json_content }, config);
//                 setRow({ ...row, json_content });
//             } else {
//                 const response = await api.post("/cms-content/faq", json_content, config);
//                 setRow(response.data);
//             }
//             toast.success(message);
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not save the FAQ page.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     const saveEditor = () => {
//         if (!hasFaqContent(html)) return toast.error("The page is empty, so it was not saved.");
//         return save(html, "FAQ page saved.");
//     };

//     const restore = () => {
//         if (window.confirm("Show the previous FAQ layout on the website? The editor version will be removed.")) {
//             save("", "Previous layout restored.").then(() => window.location.reload());
//         }
//     };

//     if (!loaded) return <div className="text-muted small mb-4">Loading editor...</div>;

//     return (
//         <div className="border rounded p-3 mb-4">
//             <h2 className="h6 fw-bold mb-3">FAQ page (banner, headings, questions and answers)</h2>
//             <GrapesEditorComponent pageData={html} setPageData={setHtml} liveSync />
//             <div className="d-flex gap-2 mt-3">
//                 <button type="button" className="btn btn-primary" disabled={saving} onClick={saveEditor}>
//                     {saving ? "Saving..." : "Save FAQ page"}
//                 </button>
//                 {row?.json_content?.page_html ? (
//                     <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={restore}>
//                         Restore previous layout
//                     </button>
//                 ) : null}
//             </div>
//         </div>
//     );
// }





"use client";
import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "@/utils/api";
import { fetchPageMedia } from "@/utils/pageMedia";
import { firstFaqRow, hasFaqContent, toFaqList } from "@/utils/faqHtml";
import { buildFaqPageHtml, repairText } from "@/utils/faqPage";

const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });

// CMS > FAQs: the whole /faq page in one editor, saved as page_html on the "faq" content row
export default function FaqPageEditor() {
    const authToken = useSelector((state) => state.auth.authToken);
    const [row, setRow] = useState(null);
    const [html, setHtml] = useState("");
    const [loaded, setLoaded] = useState(false);
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        const config = { headers: { Authorization: `Bearer ${authToken}` } };
        try {
            const [page, faqs, banner, media] = await Promise.all([
                api.get("/cms-content/faq", config),
                api.get("/cms-content/faqs", config),
                api.get("/cms-gallery-design/manage-banner?key=faq", config),
                fetchPageMedia("/faq"),
            ]);
            const saved = firstFaqRow(page.data);
            setRow(saved);
            setHtml(repairText(saved?.json_content?.page_html) || buildFaqPageHtml({
                banner: banner.data,
                media,
                headingHtml: saved?.json_content?.heading_html,
                faqs: toFaqList(faqs.data),
            }));
            setLoaded(true);
        } catch {
            // editor stays closed, so a half-loaded page can never be saved
            toast.error("Could not load the FAQ page. Please reload.");
        }
    }, [authToken]);

    useEffect(() => {
        load();
    }, [load]);

    const save = async () => {
        if (!hasFaqContent(html)) return toast.error("The page is empty, so it was not saved.");
        setSaving(true);
        const config = { headers: { Authorization: `Bearer ${authToken}` } };
        const json_content = { ...(row?.json_content || {}), page_html: html };
        try {
            if (row?.id) {
                await api.patch(`/cms-content/${row.id}`, { json_content }, config);
                setRow({ ...row, json_content });
            } else {
                const response = await api.post("/cms-content/faq", json_content, config);
                setRow(response.data);
            }
            toast.success("FAQ page saved.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not save the FAQ page.");
        } finally {
            setSaving(false);
        }
    };

    if (!loaded) return <div className="text-muted small mb-4">Loading editor...</div>;

    return (
        <div className="border rounded p-3 mb-4">
            <h2 className="h6 fw-bold mb-3">FAQ page (banner, headings, questions and answers)</h2>
            <GrapesEditorComponent pageData={html} setPageData={setHtml} liveSync />
            <button type="button" className="btn btn-primary mt-3" disabled={saving} onClick={save}>
                {saving ? "Saving..." : "Save FAQ page"}
            </button>
        </div>
    );
}
