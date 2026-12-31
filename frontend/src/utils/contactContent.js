// // // Contact page: helpers shared by the public page and CMS > Contact Page.
// // const str = (v) => (typeof v === "string" ? v.trim() : "");
// // const esc = (v) => str(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// // const safeTag = (t, fallback) => (/^h[1-6]$/.test(t) ? t : fallback);
// // const color = (v) => (/^#[0-9a-f]{3,8}$/i.test(v || "") && !/^#f{3}(f{3})?$/i.test(v) ? `;color:${v}` : "");

// // /** Banner content: the editor HTML, or one built from the older separate fields. */
// // export function bannerHtml(banner = {}) {
// //   if (typeof banner.html === "string") return wrapHero(banner.html);
// //   const eyebrowTag = safeTag(banner.eyebrowTag, "p");
// //   const headingTag = safeTag(banner.headingTag, "h1");
// //   return wrapHero([
// //     banner.eyebrow && `<${eyebrowTag} style="text-align:center;font-size:1rem${color(banner.headingColor)}">${esc(banner.eyebrow)}</${eyebrowTag}>`,
// //     banner.heading && `<${headingTag} style="text-align:center;font-size:clamp(2.5rem,5vw,4rem);font-weight:700${color(banner.headingColor)}">${esc(banner.heading)}</${headingTag}>`,
// //     banner.description && `<p style="text-align:center;font-size:${Number(banner.descriptionFontSize) || 18}px${color(banner.descriptionColor)}">${esc(banner.description)}</p>`,
// //   ].filter(Boolean).join(""));
// // }

// // /**
// //  * Editor canvas only (never saved): show the banner as the website does.
// //  * :where() keeps specificity at zero, so anything picked in the style panel still wins.
// //  */
// // export const bannerCanvasCss = (html, banner) => `
// // html, body { min-height: 100%; background: ${heroBackground(html, banner)} !important; }
// // body { color: #fff; text-align: center; }
// // :where(h1,h2,h3,h4,h5,h6) { margin: 0 0 .5rem; line-height: 1.2; color: inherit; }
// // :where(p) { margin: 0 0 1rem; }
// // `;

// // /** Saved JSON. A first-ever save used to be stored one level too deep ({ json_content: "..." }). */
// // export function contactJson(value) {
// //   try {
// //     let data = typeof value === "string" ? JSON.parse(value) : value;
// //     if (data?.json_content !== undefined) data = contactJson(data.json_content);
// //     return data && typeof data === "object" ? data : null;
// //   } catch {
// //     return null;
// //   }
// // }

// // /** Global Site Settings centres, followed by any that exist only in CMS > Contact Page. */
// // export function mergeCenters(cmsCenters = [], globalCenters = []) {
// //   const key = (v) => str(v).toLowerCase().replace(/[^a-z0-9]/g, "");
// //   const used = new Set();
// //   const synced = globalCenters.map((c, i) => {
// //     const free = cmsCenters.filter((x) => !used.has(x));
// //     const own = free.find((x) => key(x.heading) === key(c.name)) || free.find((x) => key(x.address) === key(c.address));
// //     if (own) used.add(own);
// //     return { ...own, id: `gc-${i}`, heading: c.name, address: c.address };
// //   });
// //   return [...synced, ...cmsCenters.filter((x) => !used.has(x))];
// // }

// // export function centersHeadingHtml(section = {}) {
// //   if (typeof section.headingHtml === "string") return section.headingHtml;
// //   return `<h2>${esc(section.heading) || "Experience Centers"}</h2>`;
// // }

// // /** Banner text is white unless a colour was picked in the editor. */
// // export const bannerTextCss = (scope) =>
// //   `${scope}, ${scope} :is(h1,h2,h3,h4,h5,h6,p,span,li,strong,em):not([style*="color"]) { color: #fff !important; }`;

// // const DEFAULT_PAGES = [
// //   [/new[\s-]*delhi/i, "/experience-center-new-delhi/"],
// //   [/noida[\s-]*ext/i, "/experience-center-noida-extension/"],
// //   [/gurugram|gurgaon/i, "/experience-center-gurugram/"],
// //   [/faridabad/i, "/experience-center-faridabad/"],
// //   [/noida/i, "/experience-center/"],
// // ];

// // export function centerPageUrl(center) {
// //   const own = str(center?.pageUrl);
// //   if (/^(\/(?!\/)|https?:\/\/)\S*$/i.test(own)) return own;
// //   return DEFAULT_PAGES.find(([re]) => re.test(center?.heading || ""))?.[1] || "";
// // }

// // // The outer box is what the editor's "Background color" applies to.
// // function wrapHero(html) {
// //   return /class="[^"]*\bhc-hero\b/.test(html) ? html : `<div class="hc-hero" style="padding:16px">${html}</div>`;
// // }

// // /** Background picked in the editor for the banner box, else the saved gradient. */
// // export function heroBackground(html, banner = {}) {
// //   for (const [tag] of String(html || "").matchAll(/<div[^>]*\bhc-hero\b[^>]*>/g)) {
// //     const style = tag.match(/\sstyle="([^"]*)"/)?.[1] || "";
// //     const value = style.match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;!]+)/i)?.[1].trim();
// //     if (value && /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|[a-z]+)$/i.test(value) && value !== "transparent") return value;
// //   }
// //   return `linear-gradient(135deg, ${banner.bgColorStart || "#0f172a"} 0%, ${banner.bgColorEnd || "#1e293b"} 100%)`;
// // }





// // Contact page: helpers shared by the public page and CMS > Contact Page.
// const str = (v) => (typeof v === "string" ? v.trim() : "");
// const esc = (v) => str(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// const safeTag = (t, fallback) => (/^h[1-6]$/.test(t) ? t : fallback);
// const color = (v) => (/^#[0-9a-f]{3,8}$/i.test(v || "") && !/^#f{3}(f{3})?$/i.test(v) ? `;color:${v}` : "");

// /** Banner content: the editor HTML, or one built from the older separate fields. */
// export function bannerHtml(banner = {}) {
//   if (typeof banner.html === "string") return wrapHero(banner.html);
//   const eyebrowTag = safeTag(banner.eyebrowTag, "p");
//   const headingTag = safeTag(banner.headingTag, "h1");
//   return wrapHero([
//     banner.eyebrow && `<${eyebrowTag} style="text-align:center;font-size:1rem${color(banner.headingColor)}">${esc(banner.eyebrow)}</${eyebrowTag}>`,
//     banner.heading && `<${headingTag} style="text-align:center;font-size:clamp(2.5rem,5vw,4rem);font-weight:700${color(banner.headingColor)}">${esc(banner.heading)}</${headingTag}>`,
//     banner.description && `<p style="text-align:center;font-size:${Number(banner.descriptionFontSize) || 18}px${color(banner.descriptionColor)}">${esc(banner.description)}</p>`,
//   ].filter(Boolean).join(""));
// }

// /**
//  * Editor canvas only (never saved): show the banner as the website does.
//  * :where() keeps specificity at zero, so anything picked in the style panel still wins.
//  */
// export const bannerCanvasCss = (html, banner) => `
// html, body { min-height: 100%; background: ${heroBackground(html, banner)} !important; }
// body { color: #fff; text-align: center; }
// :where(h1,h2,h3,h4,h5,h6) { margin: 0 0 .5rem; line-height: 1.2; color: inherit; }
// :where(p) { margin: 0 0 1rem; }
// `;

// /** Saved JSON. A first-ever save used to be stored one level too deep ({ json_content: "..." }). */
// export function contactJson(value) {
//   try {
//     let data = typeof value === "string" ? JSON.parse(value) : value;
//     if (data?.json_content !== undefined) data = contactJson(data.json_content);
//     return data && typeof data === "object" ? data : null;
//   } catch {
//     return null;
//   }
// }

// /** Global Site Settings centres, followed by any that exist only in CMS > Contact Page. */
// export function mergeCenters(cmsCenters = [], globalCenters = []) {
//   const key = (v) => str(v).toLowerCase().replace(/[^a-z0-9]/g, "");
//   const used = new Set();
//   const synced = globalCenters.map((c, i) => {
//     const free = cmsCenters.filter((x) => !used.has(x));
//     const own = free.find((x) => key(x.heading) === key(c.name)) || free.find((x) => key(x.address) === key(c.address));
//     if (own) used.add(own);
//     return { ...own, id: `gc-${i}`, heading: c.name, address: c.address };
//   });
//   return [...synced, ...cmsCenters.filter((x) => !used.has(x))];
// }

// export function centersHeadingHtml(section = {}) {
//   if (typeof section.headingHtml === "string") return section.headingHtml;
//   return `<h2>${esc(section.heading) || "Experience Centers"}</h2>`;
// }

// /** Banner text is white unless a colour was picked in the editor. */
// export const bannerTextCss = (scope) =>
//   `${scope}, ${scope} :is(h1,h2,h3,h4,h5,h6,p,span,li,strong,em):not([style*="color"]) { color: #fff !important; }`;

// const DEFAULT_PAGES = [
//   [/new[\s-]*delhi/i, "/experience-center-new-delhi/"],
//   [/noida[\s-]*ext/i, "/experience-center-noida-extension/"],
//   [/gurugram|gurgaon/i, "/experience-center-gurugram/"],
//   [/faridabad/i, "/experience-center-faridabad/"],
//   [/noida/i, "/experience-center-noida"],
// ];

// export function centerPageUrl(center) {
//   const own = str(center?.pageUrl);
//   if (/^(\/(?!\/)|https?:\/\/)\S*$/i.test(own)) return own;
//   return DEFAULT_PAGES.find(([re]) => re.test(center?.heading || ""))?.[1] || "";
// }

// // The outer box is what the editor's "Background color" applies to.
// function wrapHero(html) {
//   return /class="[^"]*\bhc-hero\b/.test(html) ? html : `<div class="hc-hero" style="padding:16px">${html}</div>`;
// }

// /** Background picked in the editor for the banner box, else the saved gradient. */
// export function heroBackground(html, banner = {}) {
//   for (const [tag] of String(html || "").matchAll(/<div[^>]*\bhc-hero\b[^>]*>/g)) {
//     const style = tag.match(/\sstyle="([^"]*)"/)?.[1] || "";
//     const value = style.match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;!]+)/i)?.[1].trim();
//     if (value && /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|[a-z]+)$/i.test(value) && value !== "transparent") return value;
//   }
//   return `linear-gradient(135deg, ${banner.bgColorStart || "#0f172a"} 0%, ${banner.bgColorEnd || "#1e293b"} 100%)`;
// }





// Contact page: helpers shared by the public page and CMS > Contact Page.
const str = (v) => (typeof v === "string" ? v.trim() : "");
const esc = (v) => str(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const safeTag = (t, fallback) => (/^h[1-6]$/.test(t) ? t : fallback);
const color = (v) => (/^#[0-9a-f]{3,8}$/i.test(v || "") && !/^#f{3}(f{3})?$/i.test(v) ? `;color:${v}` : "");

/** Banner content: the editor HTML, or one built from the older separate fields. */
export function bannerHtml(banner = {}) {
  if (typeof banner.html === "string") return wrapHero(banner.html);
  const eyebrowTag = safeTag(banner.eyebrowTag, "p");
  const headingTag = safeTag(banner.headingTag, "h1");
  return wrapHero([
    banner.eyebrow && `<${eyebrowTag} style="text-align:center;font-size:1rem${color(banner.headingColor)}">${esc(banner.eyebrow)}</${eyebrowTag}>`,
    banner.heading && `<${headingTag} style="text-align:center;font-size:clamp(2.5rem,5vw,4rem);font-weight:700${color(banner.headingColor)}">${esc(banner.heading)}</${headingTag}>`,
    banner.description && `<p style="text-align:center;font-size:${Number(banner.descriptionFontSize) || 18}px${color(banner.descriptionColor)}">${esc(banner.description)}</p>`,
  ].filter(Boolean).join(""));
}

/**
 * Editor canvas only (never saved): show the banner as the website does.
 * :where() keeps specificity at zero, so anything picked in the style panel still wins.
 */
export const bannerCanvasCss = (html, banner) => `
html, body { min-height: 100%; background: ${heroBackground(html, banner)} !important; }
body { color: #fff; text-align: center; }
.hc-hero { background: transparent !important; }
:where(h1,h2,h3,h4,h5,h6) { margin: 0 0 .5rem; line-height: 1.2; color: inherit; }
:where(p) { margin: 0 0 1rem; }
`;

/** Saved JSON. A first-ever save used to be stored one level too deep ({ json_content: "..." }). */
export function contactJson(value) {
  try {
    let data = typeof value === "string" ? JSON.parse(value) : value;
    if (data?.json_content !== undefined) data = contactJson(data.json_content);
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

/** Global Site Settings centres, followed by any that exist only in CMS > Contact Page. */
export function mergeCenters(cmsCenters = [], globalCenters = []) {
  const key = (v) => str(v).toLowerCase().replace(/[^a-z0-9]/g, "");
  const used = new Set();
  const synced = globalCenters.map((c, i) => {
    const free = cmsCenters.filter((x) => !used.has(x));
    const own = free.find((x) => key(x.heading) === key(c.name)) || free.find((x) => key(x.address) === key(c.address));
    if (own) used.add(own);
    return { ...own, id: `gc-${i}`, heading: c.name, address: c.address };
  });
  return [...synced, ...cmsCenters.filter((x) => !used.has(x))];
}

export function centersHeadingHtml(section = {}) {
  if (typeof section.headingHtml === "string") return section.headingHtml;
  return `<h2>${esc(section.heading) || "Experience Centers"}</h2>`;
}

/** Banner text is white unless a colour was picked in the editor. */
export const bannerTextCss = (scope) =>
  `${scope}, ${scope} :is(h1,h2,h3,h4,h5,h6,p,span,li,strong,em):not([style*="color"]) { color: #fff !important; }
  ${scope} .hc-hero { background: transparent !important; }`;

const DEFAULT_PAGES = [
  [/new[\s-]*delhi/i, "/experience-center-new-delhi/"],
  [/noida[\s-]*ext/i, "/experience-center-noida-extension/"],
  [/gurugram|gurgaon/i, "/experience-center-gurugram/"],
  [/faridabad/i, "/experience-center-faridabad/"],
  [/noida/i, "/experience-center-noida"],
];

export function centerPageUrl(center) {
  const own = str(center?.pageUrl);
  if (/^(\/(?!\/)|https?:\/\/)\S*$/i.test(own)) return own;
  return DEFAULT_PAGES.find(([re]) => re.test(center?.heading || ""))?.[1] || "";
}

// The outer box groups the banner content; it stays see-through so the banner colours show.
function wrapHero(html) {
  return /class="[^"]*\bhc-hero\b/.test(html) ? html : `<div class="hc-hero" style="padding:16px">${html}</div>`;
}

/** Banner background: the two colours picked in CMS > Contact Page. */
export function heroBackground(html, banner = {}) {
  const pick = (v, fallback) => (/^#[0-9a-f]{3,8}$/i.test(v || "") ? v : fallback);
  return `linear-gradient(135deg, ${pick(banner.bgColorStart, "#0f172a")} 0%, ${pick(banner.bgColorEnd, "#1e293b")} 100%)`;
}