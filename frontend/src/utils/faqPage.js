// // One-document FAQ page (banner + headings + accordion) and the shared accordion helpers.
// import { faqItemHtml } from "./estimatorSections";
// import { DEFAULT_FAQ_HEADING, toEditorHtml } from "./faqHtml";

// const esc = (value) =>
//     String(value || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// // Block dropped into any page from the editor ("Page sections > FAQ accordion")
// export const GENERIC_FAQ =
//     '<div class="hc-faq" data-hc-block="faq">' +
//     faqItemHtml("Write your first question here", "Write the answer here.") +
//     faqItemHtml("Write your second question here", "Write the answer here.") +
//     "</div>";

// // One answer open at a time (native <details name>, no JavaScript needed)
// export const exclusiveFaq = (html) =>
//     String(html || "").replace(/<details\b([^>]*\bhc-faq-item\b[^>]*)>/gi, (tag, attributes) =>
//         `<details${attributes.replace(/\s(?:open|name)(?:="[^"]*")?(?=\s|$)/gi, "")} name="hc-faq">`);

// export const openFirstFaq = (html) =>
//     String(html || "").replace(/<details\b(?=[^>]*\bhc-faq-item\b)/i, '<details open=""');

// // Old answers can hold broken characters such as "weâ€™ll"
// const BROKEN = [["â€™", "’"], ["â€˜", "‘"], ["â€œ", "“"], ["â€\u009d", "”"], ["â€“", "–"], ["â€”", "—"], ["â€¦", "…"]];
// const repairText = (value) => BROKEN.reduce((text, [bad, good]) => text.split(bad).join(good), String(value || ""));

// const bannerHtml = (banner, media) => {
//     const heading = banner?.banner_heading || "Frequently Asked Questions";
//     const text = banner?.banner_description || "Get all the information you need";
//     const tag = /^h[1-6]$/.test(banner?.banner_heading_tag) ? banner.banner_heading_tag : "h1";
//     const src = media?.banner_desktop || banner?.banner_image || "";
//     const size = parseInt(banner?.banner_description_font_size, 10) || 16;
//     return (
//         '<section data-hc-banner="1" class="hc-banner-nocopy" style="position:relative;display:flex;align-items:center;min-height:50vh;overflow:hidden;background-color:#2b2b2b;">' +
//         `<img data-hc-banner-img="1"${src ? ` src="${esc(src)}"` : ""} alt="${esc(banner?.banner_alt || heading)}" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;margin:0;">` +
//         '<div data-hc="banner-content" style="position:relative;width:100%;padding:48px 24px;color:#ffffff;text-align:center;text-shadow:2px 2px 4px rgba(0,0,0,0.8);">' +
//         `<${tag} style="color:#ffffff;margin:0 0 8px;">${esc(heading)}</${tag}>` +
//         `<p style="color:#ffffff;font-size:${size}px;margin:0;">${esc(text)}</p>` +
//         "</div></section>"
//     );
// };

// // Builds the first version of the page from what is on the website today. Nothing old is changed.
// export const buildFaqPageHtml = ({ banner, media, headingHtml, faqs }) => {
//     const items = (faqs || []).map((faq) => {
//         // the <style data-hc-*> helpers are added again by the editor on save
//         const answer = toEditorHtml(repairText(faq?.json_content?.description))
//             .replace(/<style[^>]*data-hc-[^>]*>[\s\S]*?<\/style>/gi, "");
//         // faqItemHtml wraps the answer in <p>; old answers already are HTML blocks
//         return faqItemHtml(esc(repairText(faq?.json_content?.title)), "__ANSWER__")
//             .replace("<p>__ANSWER__</p>", () => answer);
//     });
//     return (
//         bannerHtml(banner, media) +
//         '<section style="max-width:1320px;margin:48px auto;padding:0 12px;">' +
//         (headingHtml ?? DEFAULT_FAQ_HEADING) +
//         `<div class="hc-faq hc-faq-lines" data-hc-block="faq">${exclusiveFaq(items.join(""))}</div>` +
//         "</section>"
//     );
// };

// // Also pasted into globals.css for the website; this copy styles the editor canvas
// export const FAQ_CSS = `
// .hc-faq{max-width:860px;margin:0 auto 24px;text-align:left;}
// .hc-faq-item{border:1px solid #d9d9d9;border-radius:10px;background:#fff;margin-bottom:10px;}
// .hc-faq-item>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;font-weight:600;color:#222;}
// .hc-faq-item>summary::-webkit-details-marker{display:none;}
// .hc-faq-item>summary::after{content:"+";font-size:24px;line-height:1;color:#c2500a;}
// .hc-faq-item[open]>summary::after{content:"\\2212";}
// .hc-faq-q{flex:1;}
// .hc-faq-a{padding:0 18px 4px;color:#444;}
// .hc-faq.hc-faq-lines{max-width:none;}
// .hc-faq-lines .hc-faq-item{border:0;border-bottom:1px solid #dee2e6;border-radius:0;margin:0;}
// .hc-faq-lines .hc-faq-item>summary{padding:18px 0;color:#ff914d;}
// .hc-faq-lines .hc-faq-a{padding:0 0 12px;}
// `;




// One-document FAQ page (banner + headings + accordion) and the shared accordion helpers.
import { faqItemHtml } from "./estimatorSections";
import { DEFAULT_FAQ_HEADING, faqText, toEditorHtml } from "./faqHtml";

const esc = (value) =>
    String(value || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Block dropped into any page from the editor ("Page sections > FAQ accordion")
export const GENERIC_FAQ =
    '<div class="hc-faq" data-hc-block="faq">' +
    faqItemHtml("Write your first question here", "Write the answer here.") +
    faqItemHtml("Write your second question here", "Write the answer here.") +
    "</div>";

// One answer open at a time (native <details name>, no JavaScript needed)
export const exclusiveFaq = (html) =>
    String(html || "").replace(/<details\b([^>]*\bhc-faq-item\b[^>]*)>/gi, (tag, attributes) =>
        `<details${attributes.replace(/\s(?:open|name)(?:="[^"]*")?(?=\s|$)/gi, "")} name="hc-faq">`);

export const openFirstFaq = (html) =>
    String(html || "").replace(/<details\b(?=[^>]*\bhc-faq-item\b)/i, '<details open=""');

// Old answers can hold broken characters such as "weâ€™ll"
const BROKEN = [["â€™", "’"], ["â€˜", "‘"], ["â€œ", "“"], ["â€\u009d", "”"], ["â€“", "–"], ["â€”", "—"], ["â€¦", "…"],
    ["ΓÇÖ", "’"], ["ΓÇÿ", "‘"], ["ΓÇ£", "“"], ["ΓÇ¥", "”"], ["ΓÇô", "–"], ["ΓÇö", "—"], ["ΓÇª", "…"]];
export const repairText = (value) => BROKEN.reduce((text, [bad, good]) => text.split(bad).join(good), String(value || ""));

const bannerHtml = (banner, media) => {
    const heading = banner?.banner_heading || "Frequently Asked Questions";
    const text = banner?.banner_description || "Get all the information you need";
    const tag = /^h[1-6]$/.test(banner?.banner_heading_tag) ? banner.banner_heading_tag : "h1";
    const src = media?.banner_desktop || banner?.banner_image || "";
    const size = parseInt(banner?.banner_description_font_size, 10) || 16;
    return (
        '<section data-hc-banner="1" class="hc-banner-nocopy" style="position:relative;display:flex;align-items:center;min-height:50vh;overflow:hidden;background-color:#2b2b2b;">' +
        `<img data-hc-banner-img="1"${src ? ` src="${esc(src)}"` : ""} alt="${esc(banner?.banner_alt || heading)}" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;margin:0;">` +
        '<div data-hc="banner-content" style="position:relative;width:100%;padding:48px 24px;color:#ffffff;text-align:center;text-shadow:2px 2px 4px rgba(0,0,0,0.8);">' +
        `<${tag} style="color:#ffffff;margin:0 0 8px;">${esc(heading)}</${tag}>` +
        `<p style="color:#ffffff;font-size:${size}px;margin:0;">${esc(text)}</p>` +
        "</div></section>"
    );
};

// Builds the first version of the page from what is on the website today. Nothing old is changed.
export const buildFaqPageHtml = ({ banner, media, headingHtml, faqs }) => {
    const items = (faqs || []).map((faq) => {
        // the <style data-hc-*> helpers are added again by the editor on save
        const answer = toEditorHtml(repairText(faq?.json_content?.description))
            .replace(/<style[^>]*data-hc-[^>]*>[\s\S]*?<\/style>/gi, "");
        // faqItemHtml wraps the answer in <p>; old answers already are HTML blocks
        return faqItemHtml(esc(repairText(faq?.json_content?.title)), "__ANSWER__")
            .replace("<p>__ANSWER__</p>", () => answer);
    });
    return (
        bannerHtml(banner, media) +
        '<section style="max-width:1320px;margin:48px auto;padding:0 12px;">' +
        (headingHtml ?? DEFAULT_FAQ_HEADING) +
        `<div class="hc-faq hc-faq-lines" data-hc-block="faq">${exclusiveFaq(items.join(""))}</div>` +
        "</section>"
    );
};

// Also pasted into globals.css for the website; this copy styles the editor canvas
export const FAQ_CSS = `
.hc-faq{max-width:860px;margin:0 auto 24px;text-align:left;}
.hc-faq-item{border:1px solid #d9d9d9;border-radius:10px;background:#fff;margin-bottom:10px;}
.hc-faq-item>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;font-weight:600;color:#222;}
.hc-faq-item>summary::-webkit-details-marker{display:none;}
.hc-faq-item>summary::after{content:"+";font-size:24px;line-height:1;color:#c2500a;}
.hc-faq-item[open]>summary::after{content:"\\2212";}
.hc-faq-q{flex:1;}
.hc-faq-a{padding:0 18px 4px;color:#444;}
.hc-faq.hc-faq-lines{max-width:none;}
.hc-faq-lines .hc-faq-item{border:0;border-bottom:1px solid #dee2e6;border-radius:0;margin:0;}
.hc-faq-lines .hc-faq-item>summary{padding:18px 0;color:#ff914d;}
.hc-faq-lines .hc-faq-a{padding:0 0 12px;}
`;

// Inner HTML of every question block, including ones nested by mistake
const faqBlocks = (html) => {
    const blocks = [];
    const open = [];
    const tags = /<details\b[^>]*>|<\/details>/gi;
    let match;
    while ((match = tags.exec(html))) {
        if (match[0][1] !== "/") open.push({ start: tags.lastIndex, isFaq: /\bhc-faq-item\b/.test(match[0]) });
        else {
            const block = open.pop();
            if (block?.isFaq) blocks.push({ start: block.start, html: html.slice(block.start, match.index) });
        }
    }
    return blocks.sort((a, b) => a.start - b.start).map((block) => block.html);
};

// FAQs for other pages (landing page): taken from the CMS > FAQs editor, else from the old list
export const faqsFromPage = (pageRow, oldRows) => {
    const row = Array.isArray(pageRow) ? pageRow[0] : pageRow;
    const html = repairText(row?.json_content?.page_html);
    if (!html) return oldRows;
    return faqBlocks(html).map((block) => {
        const [, question = "", answer = ""] = block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*)/i) || [];
        return {
            json_content: {
                title: faqText(question),
                description: answer.replace(/<details\b[\s\S]*<\/details>/gi, "").replace(/\bhc-faq-a\b/g, ""),
            },
        };
    }).filter((faq) => faq.json_content.title);
};
