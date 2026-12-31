// // // FAQ questions/answers may be plain text (old blogs) or HTML from the GrapesJS editor.
// // const HTML_RE = /<\/?[a-z][\s\S]*?>/i;

// // export const isFaqHtml = (value) => HTML_RE.test(String(value || ""));

// // export const faqText = (value) =>
// //     String(value || "")
// //         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
// //         .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
// //         .replace(/<[^>]+>/g, "")
// //         .replace(/&nbsp;/g, " ")
// //         .replace(/&lt;/g, "<")
// //         .replace(/&gt;/g, ">")
// //         .replace(/&quot;/g, '"')
// //         .replace(/&#39;/g, "'")
// //         .replace(/&amp;/g, "&")
// //         .replace(/\s+/g, " ")
// //         .trim();

// // export const hasFaqContent = (value) => Boolean(faqText(value)) || /<(img|iframe|table)\b/i.test(String(value || ""));

// // // Old plain text -> HTML for the editor, keeping line breaks
// // export const toEditorHtml = (value) => {
// //     const text = String(value || "");
// //     if (!text || isFaqHtml(text)) return text;
// //     const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// //     return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
// // };

// // // The question sits inside a <button>, so only inline formatting is allowed there
// // export const toInlineHtml = (value) =>
// //     String(value || "")
// //         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
// //         .replace(/<\/(p|div|li|h[1-6])>\s*(?=<(p|div|li|h[1-6])\b)/gi, " ")
// //         .replace(/<(?!\/?(b|i|u|s|strong|em|span|sup|sub|br)\b)[^>]*>/gi, "")
// //         .trim();



// // FAQ questions/answers may be plain text (old blogs) or HTML from the GrapesJS editor.
// const HTML_RE = /<\/?[a-z][\s\S]*?>/i;

// export const isFaqHtml = (value) => HTML_RE.test(String(value || ""));

// export const faqText = (value) =>
//     String(value || "")
//         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
//         .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
//         .replace(/<[^>]+>/g, "")
//         .replace(/&nbsp;/g, " ")
//         .replace(/&lt;/g, "<")
//         .replace(/&gt;/g, ">")
//         .replace(/&quot;/g, '"')
//         .replace(/&#39;/g, "'")
//         .replace(/&amp;/g, "&")
//         .replace(/\s+/g, " ")
//         .trim();

// export const hasFaqContent = (value) => Boolean(faqText(value)) || /<(img|iframe|table)\b/i.test(String(value || ""));

// // Old plain text -> HTML for the editor, keeping line breaks
// export const toEditorHtml = (value) => {
//     const text = String(value || "");
//     if (!text || isFaqHtml(text)) return text;
//     const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
//     return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
// };

// // The question sits inside a <button>, so only inline formatting is allowed there
// export const toInlineHtml = (value) =>
//     String(value || "")
//         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
//         .replace(/<\/(p|div|li|h[1-6])>\s*(?=<(p|div|li|h[1-6])\b)/gi, " ")
//         .replace(/<(?!\/?(b|i|u|s|strong|em|span|sup|sub|br)\b)[^>]*>/gi, "")
//         .trim();




import DOMPurify from "isomorphic-dompurify";

// // FAQ questions/answers may be plain text (old blogs) or HTML from the GrapesJS editor.
// const HTML_RE = /<\/?[a-z][\s\S]*?>/i;

// export const isFaqHtml = (value) => HTML_RE.test(String(value || ""));

// export const faqText = (value) =>
//     String(value || "")
//         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
//         .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
//         .replace(/<[^>]+>/g, "")
//         .replace(/&nbsp;/g, " ")
//         .replace(/&lt;/g, "<")
//         .replace(/&gt;/g, ">")
//         .replace(/&quot;/g, '"')
//         .replace(/&#39;/g, "'")
//         .replace(/&amp;/g, "&")
//         .replace(/\s+/g, " ")
//         .trim();

// export const hasFaqContent = (value) => Boolean(faqText(value)) || /<(img|iframe|table)\b/i.test(String(value || ""));

// // Old plain text -> HTML for the editor, keeping line breaks
// export const toEditorHtml = (value) => {
//     const text = String(value || "");
//     if (!text || isFaqHtml(text)) return text;
//     const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
//     return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
// };

// // The question sits inside a <button>, so only inline formatting is allowed there
// export const toInlineHtml = (value) =>
//     String(value || "")
//         .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
//         .replace(/<\/(p|div|li|h[1-6])>\s*(?=<(p|div|li|h[1-6])\b)/gi, " ")
//         .replace(/<(?!\/?(b|i|u|s|strong|em|span|sup|sub|br)\b)[^>]*>/gi, "")
//         .trim();



// FAQ questions/answers may be plain text (old blogs) or HTML from the GrapesJS editor.
const HTML_RE = /<\/?[a-z][\s\S]*?>/i;

export const isFaqHtml = (value) => HTML_RE.test(String(value || ""));

export const faqText = (value) =>
    String(value || "")
        .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();

export const hasFaqContent = (value) => Boolean(faqText(value)) || /<(img|iframe|table)\b/i.test(String(value || ""));

// Old plain text -> HTML for the editor, keeping line breaks
export const toEditorHtml = (value) => {
    const text = String(value || "");
    if (!text || isFaqHtml(text)) return text;
    const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
};

// The question sits inside a <button>, so only inline formatting is allowed there
export const toInlineHtml = (value) =>
    String(value || "")
        .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<\/(p|div|li|h[1-6])>\s*(?=<(p|div|li|h[1-6])\b)/gi, " ")
        .replace(/<(?!\/?(b|i|u|s|strong|em|span|sup|sub|br)\b)[^>]*>/gi, "")
        .trim();

// Safe HTML for the website (keeps links that open in a new tab, videos and editor CSS)
export const sanitizeFaqHtml = (value) =>
    DOMPurify.sanitize(String(value || ""), {
        FORCE_BODY: true,
        ADD_TAGS: ["iframe", "style"],
        ADD_ATTR: ["target", "allow", "allowfullscreen", "frameborder"],
        FORBID_ATTR: ["srcdoc"],
    });

// Shown until the FAQ page heading is saved from the CMS for the first time
export const DEFAULT_FAQ_HEADING =
    '<h2 style="text-align:center">High Creation Interior</h2>' +
    '<h3 style="text-align:center;color:#c2500a">Frequently Asked Questions</h3>';

// /cms-content/faq returns one row, a list of rows, or an empty body
export const firstFaqRow = (data) => (Array.isArray(data) ? data[0] : data) || null;

// /cms-content/faqs returns an object (not a list) when there is only one FAQ
export const toFaqList = (data) => (Array.isArray(data) ? data : data?.json_content ? [data] : []);
