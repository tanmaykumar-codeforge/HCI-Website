// Post body images (server-side): lazy-load them and give phones a resized copy
// from the Next.js image optimizer. The original files and desktop rendering are unchanged.
import { canOptimize, optimizedUrl } from "@/utils/optimizedImage";

const MOBILE_WIDTH = 750; // must be one of images.deviceSizes in next.config

// existing <picture> blocks (captured, so they are left alone) or a single <img>
const PARTS = /(<picture\b[\s\S]*?<\/picture>)|<img\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;

export const makeImagesResponsive = (html, { eagerFirst = false } = {}) => {
  if (!html || !/<img\b/i.test(html)) return html;
  let count = 0;

  return html.replace(PARTS, (match, picture, rawAttrs) => {
    if (picture) return match;

    let attrs = rawAttrs.replace(/\s*\/\s*$/, "");
    const isFirst = count++ === 0;
    if (!(eagerFirst && isFirst) && !/\sloading\s*=/i.test(attrs)) attrs += ' loading="lazy"';
    if (!/\sdecoding\s*=/i.test(attrs)) attrs += ' decoding="async"';
    const img = `<img${attrs}>`;

    const found = attrs.match(/\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const src = (found?.[1] ?? found?.[2] ?? "").replace(/&amp;/g, "&");
    if (/\ssrcset\s*=/i.test(attrs) || src.startsWith("/_next/") || !canOptimize(src)) return img;

    const mobileSrc = optimizedUrl(src, MOBILE_WIDTH).replace(/&/g, "&amp;");
    return `<picture style="display:contents"><source media="(max-width: 767.98px)" srcset="${mobileSrc}">${img}</picture>`;
  });
};