// import { BlogListing, generateMetadata as blogMetadata } from "../../page";

// // SPD-02: cacheable (ISR) version of /blog?page=N. Middleware rewrites /blog?page=N here;
// // a direct visit to this path is redirected back to /blog?page=N by middleware.
// export const revalidate = 300;
// export async function generateStaticParams() {
//   return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
// }


// export async function generateMetadata() {
//   return blogMetadata();
// }

// export default async function BlogPaginationPage({ params }) {
//   const { n } = await params;
//   return BlogListing({ searchParams: { page: n } });
// }




import { BlogListing, generateMetadata as blogMetadata } from "../../page";
import { fetchUrlRules, publicUrl } from "@/utils/pageRules";

// SPD-02: cacheable (ISR) version of /blog?page=N. Middleware rewrites /blog?page=N here;
// a direct visit to this path is redirected back to /blog?page=N by middleware.
export const revalidate = 300;
export async function generateStaticParams() {
  return []; // nothing pre-built; pages are generated on first visit, then cached (ISR)
}


export async function generateMetadata({ params }) {
  const { n } = await params;
  const metadata = await blogMetadata();
  const path = `/blog?page=${n}`;
  const changed = publicUrl(await fetchUrlRules(), path);
  const base = String(metadata.alternates?.canonical || "").replace(/\/$/, "");
  // only when the CMS has changed this page's URL
  if (changed === path || !base.endsWith("/blog")) return metadata;
  const canonical = `${base.slice(0, -"/blog".length)}${changed}`;
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical },
    openGraph: { ...metadata.openGraph, url: canonical },
  };
}

export default async function BlogPaginationPage({ params }) {
  const { n } = await params;
  return BlogListing({ searchParams: { page: n } });
}
