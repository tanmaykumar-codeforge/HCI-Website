// // Career page header: ONE editor (CMS > Career) holds the banner text and the text below the banner.
// // Everything above the divider line is shown on the banner photo, everything below it under the banner.
// export const CAREER_SPLIT_HR =
//   '<hr class="hc-banner-split" style="border:0;border-top:3px dashed #ff914d;margin:24px 0;opacity:1">';

// const SPLIT_RE = /<hr\b[^>]*\bhc-banner-split\b[^>]*>/i;
// const STYLE_RE = /<style\b[\s\S]*?<\/style>/gi;

// export const CAREER_DEFAULTS = {
//   bgHeading: "Join High Creation Interior",
//   bannerHeading: "Where passion for design meets innovation.",
//   bannerDescription:
//     "Where passion for design meets innovation, we create spaces that inspire and elevate. By blending creativity with the latest technology, we craft personalized interiors that are both beautiful and functional. Our team is dedicated to pushing boundaries, offering cutting-edge solutions that transform ideas into reality. With every project, we strive to deliver designs that not only captivate but also enhance the way you live and work.",
// };

// const escapeHtml = (value) =>
//   String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// const headingTag = (value) => (/^h[1-6]$/.test(value) ? value : "h1");

// // Builds the editor content from the old separate fields (used until the editor is saved once)
// export const buildCareerHeaderHtml = (content = {}) => {
//   const bgTag = headingTag(content.bgHeadingTag);
//   const tag = headingTag(content.bannerHeadingTag);
//   const fontSize = Number(content.bannerDescFontSize) || 16;

//   return [
//     `<${bgTag} style="text-align:center">${escapeHtml(content.bgHeading || CAREER_DEFAULTS.bgHeading)}</${bgTag}>`,
//     '<div style="text-align:center"><a class="hc-btn hc-btn-primary" href="#open-roles">View Open Roles</a></div>',
//     CAREER_SPLIT_HR,
//     `<${tag} style="text-align:center;font-size:2.5rem;font-weight:700">${escapeHtml(content.bannerHeading || CAREER_DEFAULTS.bannerHeading)}</${tag}>`,
//     `<p style="text-align:center;font-size:${fontSize}px;line-height:1.8;color:#6c757d">${escapeHtml(content.bannerDescription || CAREER_DEFAULTS.bannerDescription)}</p>`,
//   ].join("");
// };

// export const hasCareerSplit = (html) => SPLIT_RE.test(String(html || ""));

// export const splitCareerHeader = (html) => {
//   const source = String(html || "");
//   const styles = (source.match(STYLE_RE) || []).join("");
//   const body = source.replace(STYLE_RE, "").replace(/<\/?body[^>]*>/gi, "");
//   const match = body.match(SPLIT_RE);

//   // Divider removed in the editor: show everything below the banner, banner is left to the caller
//   if (!match) return { styles, banner: null, intro: body };

//   return {
//     styles,
//     banner: body.slice(0, match.index),
//     intro: body.slice(match.index + match[0].length),
//   };
// };





// Career page header: ONE editor (CMS > Career) holds the banner text and the text below the banner.
// Content inside the banner box is shown on the banner photo, everything else below the banner.
export const CAREER_BOX_OPEN = '<section class="hc-banner-box">';

// Older saved format used a divider line between the two parts
const SPLIT_RE = /<hr\b[^>]*\bhc-banner-split\b[^>]*>/i;
const BOX_RE = /<section\b[^>]*\bhc-banner-box\b[^>]*>/i;
const STYLE_RE = /<style\b[\s\S]*?<\/style>/gi;

export const CAREER_DEFAULTS = {
  bgHeading: "Join High Creation Interior",
  bannerHeading: "Where passion for design meets innovation.",
  bannerDescription:
    "Where passion for design meets innovation, we create spaces that inspire and elevate. By blending creativity with the latest technology, we craft personalized interiors that are both beautiful and functional. Our team is dedicated to pushing boundaries, offering cutting-edge solutions that transform ideas into reality. With every project, we strive to deliver designs that not only captivate but also enhance the way you live and work.",
};

const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const headingTag = (value) => (/^h[1-6]$/.test(value) ? value : "h1");

// Builds the editor content from the old separate fields (used until the editor is saved once)
export const buildCareerHeaderHtml = (content = {}) => {
  const bgTag = headingTag(content.bgHeadingTag);
  const tag = headingTag(content.bannerHeadingTag);
  const fontSize = Number(content.bannerDescFontSize) || 16;

  return [
    CAREER_BOX_OPEN,
    `<${bgTag} style="text-align:center">${escapeHtml(content.bgHeading || CAREER_DEFAULTS.bgHeading)}</${bgTag}>`,
    '<div style="text-align:center"><a class="hc-btn hc-btn-primary" href="#open-roles">View Open Roles</a></div>',
    "</section>",
    `<${tag} style="text-align:center;font-size:2.5rem;font-weight:700">${escapeHtml(content.bannerHeading || CAREER_DEFAULTS.bannerHeading)}</${tag}>`,
    `<p style="text-align:center;font-size:${fontSize}px;line-height:1.8;color:#6c757d">${escapeHtml(content.bannerDescription || CAREER_DEFAULTS.bannerDescription)}</p>`,
  ].join("");
};

// Position of the banner box, matching nested <section> tags correctly
const findBox = (body) => {
  const open = body.match(BOX_RE);
  if (!open) return null;

  const tags = /<\/?section\b[^>]*>/gi;
  tags.lastIndex = open.index + open[0].length;
  let depth = 1;
  let tag;
  while ((tag = tags.exec(body))) {
    depth += tag[0][1] === "/" ? -1 : 1;
    if (depth === 0) {
      return { start: open.index, innerStart: open.index + open[0].length, innerEnd: tag.index, end: tags.lastIndex };
    }
  }
  return null;
};

export const hasCareerBox = (html) => BOX_RE.test(String(html || ""));

// Converts content saved with the old divider line into the banner box format
export const toCareerBoxHtml = (html) => {
  const source = String(html || "");
  if (hasCareerBox(source)) return source;
  const body = source.replace(/<\/?body[^>]*>/gi, "");
  const match = body.match(SPLIT_RE);
  if (!match) return source;
  return `${CAREER_BOX_OPEN}${body.slice(0, match.index)}</section>${body.slice(match.index + match[0].length)}`;
};

export const splitCareerHeader = (html) => {
  const source = toCareerBoxHtml(html);
  const styles = (source.match(STYLE_RE) || []).join("");
  const body = source.replace(STYLE_RE, "").replace(/<\/?body[^>]*>/gi, "");
  const box = findBox(body);

  // Banner box removed in the editor: show everything below the banner, banner is left to the caller
  if (!box) return { styles, banner: null, intro: body };

  return {
    styles,
    banner: body.slice(box.innerStart, box.innerEnd),
    intro: body.slice(0, box.start) + body.slice(box.end),
  };
};
