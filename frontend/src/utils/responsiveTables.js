// Prepares CMS post tables for phones (server-side, no client JS). Styles: "Post tables" in globals.css.
// Simple tables become one card per row. Merged-cell / nested tables scroll with a "Swipe" hint.

const textOf = (html) =>
  html.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;|\u00a0/g, " ").replace(/\s+/g, " ").trim();

const addClass = (attrs, name) =>
  /(^|\s)class\s*=\s*["']/i.test(attrs)
    ? attrs.replace(/(^|\s)(class\s*=\s*["'])/i, `$1$2${name} `)
    : `${attrs} class="${name}"`;

const getCells = (row) => [...row.matchAll(/<(td|th)\b([^>]*)>([\s\S]*?)<\/\1>/gi)];

// header cell = <th>, styled bold, or all of its text inside <strong>/<b>
const isHeaderCell = ([, tag, attrs, inner]) => {
  if (/<(a|img)\b/i.test(inner)) return false;
  if (!textOf(inner) || tag.toLowerCase() === "th") return true;
  if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(attrs)) return true;
  const bold = [...inner.matchAll(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => m[2]).join(" ");
  return textOf(bold).replace(/\s/g, "") === textOf(inner).replace(/\s/g, "");
};

const transformTable = (table) => {
  const rows = table.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) || [];
  if (!rows.length) return table;

  const columns = Math.max(...rows.map((row) => getCells(row).length));
  const isNested = (table.match(/<table\b/gi) || []).length > 1;

  if (isNested || /\s(col|row)span\s*=\s*["']?(?!1\b)\d/i.test(table)) {
    if (columns < 3) return table;
    return `<p class="hc-swipe-hint" aria-hidden="true">Swipe &rarr;</p><div class="hc-scroll">${table}</div>`;
  }

  const first = getCells(rows[0]);
  const hasHeader =
    rows.length > 1 &&
    first.some((cell) => textOf(cell[3])) &&
    (/<thead\b/i.test(table) || first.every(isHeaderCell));
  const labels = hasHeader ? first.map((cell) => textOf(cell[3]).replace(/"/g, "&quot;")) : [];

  let rowIndex = -1;
  return table
    .replace(/^<table\b([^>]*)>/i, (m, attrs) => `<table${addClass(attrs, "hc-stack")}>`)
    .replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi, (row, rowAttrs, inner) => {
      rowIndex += 1;
      if (hasHeader && rowIndex === 0) return `<tr${addClass(rowAttrs, "hc-head")}>${inner}</tr>`;

      let col = -1;
      const cells = inner.replace(
        /<(td|th)\b([^>]*)>([\s\S]*?)<\/\1>/gi,
        (cell, tag, attrs, content) => {
          col += 1;
          if (!textOf(content) && !/<(img|iframe|video|svg|input)\b/i.test(content)) {
            return `<${tag}${addClass(attrs, "hc-empty")}>${content}</${tag}>`;
          }
          const label = labels[col] ? ` data-label="${labels[col]}"` : "";
          return `<${tag}${attrs}${label}>${content}</${tag}>`;
        }
      );
      return `<tr${rowAttrs}>${cells}</tr>`;
    });
};

export const makeTablesResponsive = (html) => {
  if (!html || !/<table\b/i.test(html)) return html;

  // walk top-level <table>…</table> blocks, keeping nested tables inside their parent
  const tags = /<table\b|<\/table\s*>/gi;
  let output = "";
  let copied = 0;
  let start = 0;
  let depth = 0;
  let match;

  while ((match = tags.exec(html))) {
    if (match[0][1] !== "/") {
      if (depth === 0) start = match.index;
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      if (depth === 0) {
        output += html.slice(copied, start) + transformTable(html.slice(start, tags.lastIndex));
        copied = tags.lastIndex;
      }
    }
  }
  return output + html.slice(copied);
};