// Default About Us page, used until the whole page is saved from the CMS editor.
// Built from the older separate fields, so the current text and images are kept.

const TICK_SRC = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="#ff914d" fill-opacity="0.18"/><path d="M7 12.6l3.4 3.4L17.2 8.8" fill="none" stroke="#ff914d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
)}`;

const TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const safeTag = (tag, fallback) => (TAGS.includes(tag) ? tag : fallback);
const esc = (value) =>
  String(value || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Lists, tables, headings etc. are already structured: never re-split those
const COMPLEX = /<(ul|ol|table|h[1-6]|img|iframe|blockquote|figure)\b/i;
const NOT_SENTENCE_END = /\b(Pvt|Ltd|Mr|Mrs|Ms|Dr|St|No|Rs|vs|e\.g|i\.e)\.$/i;

// Splits rich text into sentences without cutting through links or bold text
function toSentences(html) {
  const clean = String(html || "")
    .replace(/&nbsp;/g, " ")
    .replace(/<\/(p|div)>|<br\s*\/?>/gi, "\n")
    .replace(/<(?!\/?(a|strong|b|em|i)\b)[^>]*>/gi, "");

  const sentences = [];
  let current = "";
  let depth = 0;
  const push = () => {
    if (current.replace(/<[^>]*>/g, "").trim()) sentences.push(current.trim());
    current = "";
  };

  clean.split(/(<[^>]+>)/).forEach((token) => {
    if (token.startsWith("<")) {
      depth += token.startsWith("</") ? -1 : 1;
      current += token;
      return;
    }
    if (depth > 0) {
      current += token;
      return;
    }
    token.split(/(\n|(?<=[.!?])\s+(?=[A-Z0-9]))/).forEach((part) => {
      if (part === undefined || part === "") return;
      if (part === "\n") push();
      else if (/^\s+$/.test(part) && /[.!?]$/.test(current) && !NOT_SENTENCE_END.test(current)) push();
      else current += part;
    });
  });
  push();
  return sentences;
}

const P = "font-size:16px !important;line-height:1.7 !important;text-align:left !important;margin:0 0 14px;";
const HEADING = "text-align:left !important;text-shadow:none;margin:0 0 16px;";
const WRAP = "max-width:1140px;margin:0 auto;padding:0 16px;";

function paragraphs(html, color) {
  if (COMPLEX.test(html || "")) return `<div style="color:${color};font-size:16px;text-align:left;">${html}</div>`;
  const list = toSentences(html);
  const out = [];
  for (let i = 0; i < list.length; i += 2) {
    out.push(`<p style="${P}color:${color} !important;">${list.slice(i, i + 2).join(" ")}</p>`);
  }
  return out.join("");
}

function bullets(html, color) {
  if (COMPLEX.test(html || "")) return paragraphs(html, color);
  return toSentences(html)
    .map(
      (sentence) =>
        `<p style="${P}color:${color} !important;display:flex;gap:10px;align-items:flex-start;"><img src="${TICK_SRC}" alt="Tick icon" style="width:22px;height:22px;flex:none;margin:2px 0 0;"><span>${sentence}</span></p>`
    )
    .join("");
}

export function buildAboutUsDefaultHtml(content = {}) {
  const Title = safeTag(content.top_title_tag, "h2");
  const Sub = safeTag(content.mid_sub_title_tag, "h3");
  const Span = safeTag(content.mid_sub_span_title_tag, "h4");
  const size = Number(content.mid_image_size) || 100;

  const introImage =
    typeof content.mid_image === "string" && content.mid_image
      ? `<img src="${esc(content.mid_image)}" alt="${esc(content.mid_image_alt || content.top_title || "About Us")}" style="display:block;width:100%;max-width:${Math.round(5.7 * size)}px;height:auto;margin:0 auto 24px;">`
      : "";

  return [
    `<section style="padding:40px 0;"><div style="${WRAP}">`,
    `<${Title} class="wallpaperHeading" style="${HEADING}">${esc(content.top_title || "About High Creation")}</${Title}>`,
    introImage,
    paragraphs(content.top_description, "#333333"),
    `</div></section>`,
    `<section style="background-color:#2b2b2b;padding:40px 0;">`,
    `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;${WRAP}">`,
    `<div data-hc="col" style="flex:1 1 420px;min-width:0;">`,
    content.mid_sub_title ? `<${Sub} style="${HEADING}color:#ffffff !important;">${esc(content.mid_sub_title)}</${Sub}>` : "",
    `<${Span} style="${HEADING}color:#ffffff !important;">${esc(content.mid_sub_span_title || "Interior designing Company?")}</${Span}>`,
    bullets(content.mid_sub_description, "#ffffff"),
    `</div>`,
    `<div data-hc="col" style="flex:1 1 300px;min-width:0;">`,
    `<img src="/images/about/Whatmakes.png" alt="What makes us best" loading="lazy" style="display:block;width:100%;height:auto;">`,
    `</div></div></section>`,
  ].join("");
}

// Banner as editable editor content. "hc-banner-nocopy" keeps the copy protection,
// and a real <img> lets CMS > Featured Image still swap desktop / mobile banners.
function banner(content) {
  const Heading = safeTag(content.banner_heading_tag, "h1");
  const heading = content.banner_heading || "About Us";
  const tagline = content.banner_description || "Get A Place Designed Exactly How You Wished";
  const taglineSize = Math.max(Number(content.banner_description_font_size) || 18, 16);
  const image = content.banner_image || "/images/services/about_us.jpg";
  const TEXT = "color:#ffffff !important;text-align:left !important;text-shadow:2px 2px 4px rgba(0,0,0,0.8);";

  return [
    `<section class="hc-banner-nocopy" data-about-banner="1" style="position:relative;display:flex;align-items:center;min-height:50vh;overflow:hidden;">`,
    `<img data-about-banner-img="1" src="${esc(image)}" alt="${esc(content.banner_image_alt || heading)}" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;margin:0;">`,
    `<div style="position:relative;width:100%;${WRAP}padding-top:64px;padding-bottom:64px;">`,
    `<${Heading} style="font-size:clamp(30px,7vw,80px) !important;${TEXT}margin:0 0 6px;">${esc(heading)}</${Heading}>`,
    `<p style="font-size:${taglineSize}px !important;${TEXT}margin:0;">${esc(tagline)}</p>`,
    `</div></section>`,
  ].join("");
}

export function buildAboutUsPage(content = {}) {
  if (content.banner_in_editor === "1" && content.page_content) return content.page_content;
  // Not saved as a whole page yet: banner from the old fields + saved or default body
  return banner(content) + (content.page_content || buildAboutUsDefaultHtml(content));
}
