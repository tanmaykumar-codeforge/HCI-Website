import { getCanonicalUrl, getRobotsDirectives } from "@/utils/seoHelpers";
import { NOT_FOUND_CACHE_TAG, NOT_FOUND_ROUTE, NOT_FOUND_SEO_DEFAULTS } from "@/utils/notFoundPage";

const getBaseUrl = () =>
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

async function getSeo(path) {
  try {
    const res = await fetch(`${getBaseUrl()}/seo-tag/route?path=${encodeURIComponent(path)}`, {
      next: { revalidate: 60, tags: [NOT_FOUND_CACHE_TAG, "seo-tag"] },
      signal: AbortSignal.timeout(4000),
    });
    return res.ok ? await res.json() : null;
  } catch (err) {
    console.error(`404 SEO fetch error (${path}):`, err?.message || err);
    return null;
  }
}

/** 404 metadata: the record saved for this URL (CMS > 404 Log), else the general /404 record. */
export async function getNotFoundMetadata(path = "") {
  const own = path ? await getSeo(path) : null;
  const seo = own || (await getSeo(NOT_FOUND_ROUTE));
  const title = seo?.meta_title || NOT_FOUND_SEO_DEFAULTS.meta_title;
  const description = seo?.meta_description || NOT_FOUND_SEO_DEFAULTS.meta_description;
  // only a canonical saved for this exact URL; null also drops the layout's "/" canonical
  const canonical = own?.canonical_url ? getCanonicalUrl({ canonicalUrl: own.canonical_url }) : null;

  return {
    title,
    description,
    ...(seo?.keywords && { keywords: seo.keywords }),
    alternates: { canonical },
    robots: { index: false, follow: getRobotsDirectives(seo || NOT_FOUND_SEO_DEFAULTS).follow },
    openGraph: {
      title: seo?.og_title || title,
      description: seo?.og_description || description,
      type: "website",
      images: [{ url: seo?.og_image || "/images/new_hc_logo.png" }],
    },
  };
}
