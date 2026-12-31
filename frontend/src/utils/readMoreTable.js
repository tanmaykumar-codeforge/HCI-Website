// Finds the hand-typed "Read more article's:" link table in a post, removes it and returns its links.

const APOSTROPHE = "(?:['’]|&#39;|&#x27;|&apos;|&rsquo;|&#8217;)?";
// spaces and inline tags that can sit between the words
const GAP = "(?:\\s|&nbsp;|<(?!\\/?(?:p|h[1-6]|div|table|figure)\\b)[^>]*>)*";
const LABEL = `Read${GAP}more${GAP}article${APOSTROPHE}s?${GAP}:?${GAP}`;

const BLOCK = new RegExp(
  `<(p|h[1-6])\\b[^>]*>${GAP}${LABEL}<\\/\\1>` + // the label line
    "(?:\\s|<p\\b[^>]*>(?:\\s|&nbsp;|<br\\s*\\/?>)*<\\/p>)*" + // empty lines
    "(?:<(figure|div)\\b[^>]*>\\s*)?" + // optional table wrapper
    "(<table\\b(?:(?!<table\\b)[\\s\\S])*?<\\/table>)" +
    "(?:\\s*<\\/\\2>)?",
  "i"
);

export const extractReadMoreTable = (html) => {
  const found = html?.match(BLOCK);
  const hrefs = found
    ? [...found[3].matchAll(/<a\b[^>]*?\shref\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1])
    : [];
  // only replace a real link table
  if (!hrefs.length) return { html, hrefs };
  return { html: html.replace(BLOCK, ""), hrefs };
};