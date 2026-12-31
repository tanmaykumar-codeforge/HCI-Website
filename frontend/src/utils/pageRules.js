// URL changes that use {n} as the page number, e.g.  /blog?page={n}  ->  /blog/{n}
// One CMS entry then covers every pagination page.

const PAGE_NUMBER = "([2-9]|[1-9]\\d{1,2})"; // 2 - 999 (page 1 stays /blog)

const clean = (value) => String(value || "").replace(/%7Bn%7D/gi, "{n}");

const numberIn = (pattern, path) => {
  const source = pattern
    .split("{n}")
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join(PAGE_NUMBER);
  return path.match(new RegExp(`^${source}(?=$|[&?#]|/$)`))?.[1];
};

/** Turns each {n} rule into a normal rule for the page number found in `url`. */
export const expandPageRules = (rules, url) => {
  const { pathname, search } = new URL(url, "https://hcinterior.in");
  const path = `${pathname}${search}`;

  return (rules || []).flatMap((rule) => {
    const from = clean(rule?.old_url);
    const to = clean(rule?.new_url);
    if (!from.includes("{n}") && !to.includes("{n}")) return [rule];
    if (!from.includes("{n}") || !to.includes("{n}")) return []; // {n} is needed on both sides
    const n = numberIn(from, path) || numberIn(to, path);
    return n ? [{ ...rule, old_url: from.replace("{n}", n), new_url: to.replace("{n}", n) }] : [];
  });
};

const isOn = (value) => value === true || value === 1 || value === "1";

/** The address the CMS has set for `path` (or `path` itself when there is no URL change). */
export const publicUrl = (rules, path) => {
  const active = expandPageRules(rules, path).filter(
    (rule) => isOn(rule.is_url_rewrite) && isOn(rule.is_active),
  );
  return active.find((rule) => rule.old_url === path)?.new_url || path;
};

export const fetchUrlRules = async () => {
  const base =
    (process.env.NODE_ENV === "development"
      ? process.env.NEXT_PUBLIC_API_DEV_URL
      : process.env.NEXT_PUBLIC_API_BASE_URL) ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "https://apidev.hcinterior.in";
  try {
    const res = await fetch(`${base}/redirects/active`, { next: { revalidate: 60, tags: ["slug-edit"] } });
    const data = res.ok ? await res.json() : [];
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("URL rules fetch failed:", error);
    return [];
  }
};
