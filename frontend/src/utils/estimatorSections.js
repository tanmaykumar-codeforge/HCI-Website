// // Page layout of /estimator-for-home. The whole page is ONE GrapesJS document (the existing
// // "content" field): headings, cards and FAQs, plus one placeholder that marks where the
// // calculator goes. Shared by the public calculator and both CMS editors.

// export const CALCULATOR_MARKER = '<div data-hc-block="calculator"></div>';

// const CALCULATOR_RE = /<div\b[^>]*data-hc-block="calculator"[^>]*>\s*<\/div>/i;

// export const faqItemHtml = (question, answer) =>
//     `<details class="hc-faq-item"><summary><span class="hc-faq-q">${question}</span></summary>` +
//     `<div class="hc-faq-a"><p>${answer}</p></div></details>`;

// export const DEFAULT_INTRO =
//     '<h1 style="text-align:center">Home Interior Cost Calculator</h1>' +
//     '<p style="text-align:center">Choose your Apartment, Villa or Flat and its BHK size, set the rooms, pick a package and get your interior design estimate.</p>';

// export const DEFAULT_FAQ =
//     '<h2 style="text-align:center">Frequently Asked Questions</h2>' +
//     '<div class="hc-faq" data-hc-block="faq">' +
//     faqItemHtml("How does the estimator work?", "Select your home type and size, set the number of rooms, choose a package, enter your details and verify your mobile number to see the quotation.") +
//     faqItemHtml("What affects my estimate?", "Home type and size, the number of rooms, whether you have movable furniture and the package you choose.") +
//     faqItemHtml("Which packages can I choose?", "Standard, Premium and Luxury.") +
//     faqItemHtml("Why do I need to enter an OTP?", "It confirms your mobile number before the quotation is shown.") +
//     "</div>";

// export const hasCalculator = (html) => CALCULATOR_RE.test(String(html || ""));

// // Content saved before this change has no marker: keep it above the calculator and add the defaults
// export const composeEstimatorLayout = (content) =>
//     hasCalculator(content) ? content : `${DEFAULT_INTRO}${content || ""}${CALCULATOR_MARKER}${DEFAULT_FAQ}`;

// // Used on save, so a cleared canvas can never lose the calculator
// export const withCalculator = (content) =>
//     hasCalculator(content) ? content : `${content || ""}${CALCULATOR_MARKER}`;

// // One FAQ open at a time: <details> sharing a "name" close each other. The first one starts open.
// const asAccordion = (html, state) =>
//     html.replace(/<details\b([^>]*\bhc-faq-item\b[^>]*)>/gi, (tag, attributes) => {
//         const clean = attributes.replace(/\s(?:open|name)(?:="[^"]*")?(?=\s|$)/gi, "");
//         const open = state.count++ === 0 ? " open" : "";
//         return `<details${clean} name="hc-faq"${open}>`;
//     });

// export const splitEstimatorLayout = (content, { headingIsH1 = false } = {}) => {
//     const [before, ...rest] = composeEstimatorLayout(content).split(CALCULATOR_RE);
//     const after = rest.join("");
//     const hasH1 = headingIsH1 || /<h1[\s>]/i.test(before + after);
//     const state = { count: 0 }; // shared, so only the first FAQ on the whole page is open
//     return {
//         before: asAccordion(hasH1 ? before : DEFAULT_INTRO + before, state),
//         after: asAccordion(after, state),
//     };
// };

// // Same look on the website and inside the editor canvas
// export const SECTIONS_CSS = `
// .hc-faq{max-width:860px;margin:0 auto 24px;}
// .hc-faq-item{border:1px solid #d9d9d9;border-radius:10px;background:#fff;margin-bottom:10px;}
// .hc-faq-item>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;font-weight:600;color:#222;}
// .hc-faq-item>summary::-webkit-details-marker{display:none;}
// .hc-faq-item>summary::after{content:"+";font-size:24px;line-height:1;color:#c2500a;}
// .hc-faq-item[open]>summary::after{content:"\\2212";}
// .hc-faq-q{flex:1;}
// .hc-faq-a{padding:0 18px 4px;color:#444;}
// `;

// export const EDITOR_CANVAS_CSS = `${SECTIONS_CSS}
// [data-hc-block="calculator"]{margin:16px 0;padding:36px 16px;border:2px dashed #ff914d;border-radius:10px;background:#fff4ec;text-align:center;font-weight:700;}
// [data-hc-block="calculator"]::before{content:"CALCULATOR (Apartment / Villa / Flat cards and all steps). Drag it, or use the arrows, to move it up or down.";}
// `;





// Page layout of /estimator-for-home. The whole page is ONE GrapesJS document (the existing
// "content" field): headings, cards and FAQs, plus one placeholder that marks where the
// calculator goes. Shared by the public calculator and both CMS editors.

// data-hc-heading records that the old "Heading" field is now a normal heading inside this document
export const CALCULATOR_MARKER = '<div data-hc-block="calculator" data-hc-heading="moved"></div>';

const CALCULATOR_RE = /<div\b[^>]*data-hc-block="calculator"[^>]*>\s*<\/div>/i;
const HEADING_MOVED_RE = /data-hc-heading="moved"/i;

// The heading saved in the old field (or the original default), as editor HTML
const stepHeading = ({ heading, heading_tag: tag } = {}) => {
    const level = /^h[1-6]$/.test(tag) ? tag : "h3";
    const text = heading
        ? String(heading).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        : 'Choose Your <span class="font_stylish">Home</span>';
    return `<${level} style="text-align:center">${text}</${level}>`;
};

export const faqItemHtml = (question, answer) =>
    `<details class="hc-faq-item"><summary><span class="hc-faq-q">${question}</span></summary>` +
    `<div class="hc-faq-a"><p>${answer}</p></div></details>`;

export const DEFAULT_INTRO =
    '<h1 style="text-align:center">Home Interior Cost Calculator</h1>' +
    '<p style="text-align:center">Choose your Apartment, Villa or Flat and its BHK size, set the rooms, pick a package and get your interior design estimate.</p>';

export const DEFAULT_FAQ =
    '<h2 style="text-align:center">Frequently Asked Questions</h2>' +
    '<div class="hc-faq" data-hc-block="faq">' +
    faqItemHtml("How does the estimator work?", "Select your home type and size, set the number of rooms, choose a package, enter your details and verify your mobile number to see the quotation.") +
    faqItemHtml("What affects my estimate?", "Home type and size, the number of rooms, whether you have movable furniture and the package you choose.") +
    faqItemHtml("Which packages can I choose?", "Standard, Premium and Luxury.") +
    faqItemHtml("Why do I need to enter an OTP?", "It confirms your mobile number before the quotation is shown.") +
    "</div>";

export const hasCalculator = (html) => CALCULATOR_RE.test(String(html || ""));

// Upgrades older content: adds the step heading (and, for very old content, intro, calculator and FAQ).
// "saved" is the CMS record that still holds the old heading and heading_tag.
export const composeEstimatorLayout = (content, saved) => {
    const html = String(content || "");
    if (hasCalculator(html)) {
        if (HEADING_MOVED_RE.test(html)) return html;
        return html.replace(CALCULATOR_RE, () => stepHeading(saved || {}) + CALCULATOR_MARKER);
    }
    return `${DEFAULT_INTRO}${stepHeading(saved || {})}${html}${CALCULATOR_MARKER}${DEFAULT_FAQ}`;
};

// Used on save, so a cleared canvas can never lose the calculator
export const withCalculator = (content) =>
    hasCalculator(content) ? content : `${content || ""}${CALCULATOR_MARKER}`;

// One FAQ open at a time: <details> sharing a "name" close each other. The first one starts open.
const asAccordion = (html, state) =>
    html.replace(/<details\b([^>]*\bhc-faq-item\b[^>]*)>/gi, (tag, attributes) => {
        const clean = attributes.replace(/\s(?:open|name)(?:="[^"]*")?(?=\s|$)/gi, "");
        const open = state.count++ === 0 ? " open" : "";
        return `<details${clean} name="hc-faq"${open}>`;
    });

export const splitEstimatorLayout = (content, saved) => {
    const [before, ...rest] = composeEstimatorLayout(content, saved).split(CALCULATOR_RE);
    const after = rest.join("");
    const hasH1 = /<h1[\s>]/i.test(before + after);
    const state = { count: 0 }; // shared, so only the first FAQ on the whole page is open
    return {
        before: asAccordion(hasH1 ? before : DEFAULT_INTRO + before, state),
        after: asAccordion(after, state),
    };
};

// Same look on the website and inside the editor canvas
export const SECTIONS_CSS = `
.estimator-calculator .step-content{padding-top:16px;}
.hc-faq{max-width:860px;margin:0 auto 24px;}
.hc-faq-item{border:1px solid #d9d9d9;border-radius:10px;background:#fff;margin-bottom:10px;}
.hc-faq-item>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;font-weight:600;color:#222;}
.hc-faq-item>summary::-webkit-details-marker{display:none;}
.hc-faq-item>summary::after{content:"+";font-size:24px;line-height:1;color:#c2500a;}
.hc-faq-item[open]>summary::after{content:"\\2212";}
.hc-faq-q{flex:1;}
.hc-faq-a{padding:0 18px 4px;color:#444;}
`;

export const EDITOR_CANVAS_CSS = `${SECTIONS_CSS}
[data-hc-block="calculator"]{margin:16px 0;padding:36px 16px;border:2px dashed #ff914d;border-radius:10px;background:#fff4ec;text-align:center;font-weight:700;}
[data-hc-block="calculator"]::before{content:"CALCULATOR (Apartment / Villa / Flat cards and all steps). Drag it, or use the arrows, to move it up or down.";}
`;
