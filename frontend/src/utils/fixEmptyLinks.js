// Cleans up links with no text in CMS-written HTML (a common rich-text editor leftover).
//  - If the same HTML already has a link with text to that page, the empty one is removed.
//  - Otherwise it gets text made from the URL, e.g. "Interior Designers in Delhi".
// Links with an aria-label or title, an image/icon inside, or an icon/button class are left alone.

const EMPTY_PART = String.raw`(?:\s|&nbsp;|&#160;|&#xa0;|&zwj;|&#8203;|\u200b|<br\s*\/?>|<\/?(?:span|strong|em|b|i|u|font)(?:\s[^<>]*)?>)`;
const ANCHOR = /<a\b([^<>]*)>((?:(?!<\/?a\b)[\s\S])*?)<\/a>/gi;
const ONLY_EMPTY = new RegExp(`^${EMPTY_PART}*$`, "i");
const BULLET = "(?:✦|•|·|\\||&bull;|&middot;)";
const MARK = "\u0000";
const SMALL_WORDS = new Set(["in", "and", "of", "for", "the", "to", "a", "an"]);

const hrefOf = (attrs) => (attrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2] ?? null);
const pathOf = (href) =>
  String(href).trim().replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0].replace(/\/+$/, "").toLowerCase();

const textFromHref = (href) =>
  (pathOf(href).split("/").pop() || "")
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w, i) => (i && SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

const isEmptyLink = (attrs, inner) =>
  hrefOf(attrs) !== null &&
  ONLY_EMPTY.test(inner) &&
  !/\b(aria-label|aria-labelledby|title)\s*=\s*["'][^"']/i.test(attrs) &&
  !/\bclass\s*=\s*["'][^"']*(\bfa[brs]?\b|\bfa-|\bbi-|icon|btn|stretched-link)/i.test(attrs + inner);

export const fixEmptyLinks = (html) => {
  if (!html || typeof html !== "string" || !/<a\b/i.test(html)) return html;

  const linkedPages = new Set();
  for (const [, attrs, inner] of html.matchAll(ANCHOR)) {
    const href = hrefOf(attrs);
    if (href !== null && !ONLY_EMPTY.test(inner)) linkedPages.add(pathOf(href));
  }

  let removed = false;
  const out = html.replace(ANCHOR, (whole, attrs, inner) => {
    if (!isEmptyLink(attrs, inner)) return whole;
    const href = hrefOf(attrs);
    const text = textFromHref(href);
    if (!text || linkedPages.has(pathOf(href))) {
      removed = true;
      return MARK;
    }
    linkedPages.add(pathOf(href));
    return `<a${attrs}>${text}</a>`;
  });
  if (!removed) return out;

  // Drop the bullet that belonged to a removed item, so two bullets don't sit side by side.
  const gap = "(?:\\s|&nbsp;|<\\/?(?:span|strong)(?:\\s[^<>]*)?>)*";
  return out
    .replace(new RegExp(`${BULLET}${gap}${MARK}(?=${gap}(?:${BULLET}|<br|<\\/p>|<\\/li>|<\\/div>|$))`, "g"), "")
    .replace(new RegExp(MARK, "g"), " ");
};
