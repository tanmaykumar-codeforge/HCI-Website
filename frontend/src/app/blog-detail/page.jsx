// // // "use client"
// // // import { useEffect, useState } from "react";
// // // import MainLayout from "../layouts/MainLayout";
// // // import { toast } from "react-toastify";
// // // import api from "@/utils/api";
// // // import { defaultAltText } from "@/utils/helper";

// // // const BlogDetail = () => {
// // //   const [blogDetails, setBlogDetails] = useState({});
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     const path = window.location.pathname;
// // //     const slug = path.split('/').pop();
// // //     const blogId = new URLSearchParams(window.location.search).get("id") ?? null;
// // //     const fetchContentManagerPages = async () => {
// // //       try {
// // //         const endpoint = blogId ? `/cms-blog/${blogId}` : `/cms-blog/blog-slug/${slug}`;
// // //         const response = await api.get(endpoint, {});

// // //         if (response.data) {
// // //           setBlogDetails(response.data);
// // //           setLoading(false);
// // //         }
// // //       } catch (err) {
// // //         toast.error(err.message ?? "Failed to fetch data. Please try again.");
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchContentManagerPages();
// // //   }, []);

// // //   return (
// // //     <div>
// // //       <head>
// // //         <title>{blogDetails?.seo_content?.meta_title ?? "My page title"}</title>
// // //         <meta name="description" content={blogDetails?.seo_content?.meta_description ?? "Default description"} />
// // //         <meta name="keywords" content={blogDetails?.seo_content?.meta_keywords ?? "Default keywords"} />
// // //         <link rel="canonical" href={blogDetails?.seo_content?.canonical_url} />
// // //         {blogDetails?.seo_content?.custom_code &&
// // //           (<script dangerouslySetInnerHTML={{ __html: blogDetails?.seo_content?.custom_code ?? "" }}></script>
// // //           )}
// // //       </head>
// // //       <MainLayout>
// // //         <main>
// // //           <div className="blog_deatil">
// // //             <div className="container">
// // //               <div className="row my-5 justify-content-center mx-0">
// // //                 <div className="col-lg-10">
// // //                   <h2 className="pb-3">
// // //                     {blogDetails?.title }
// // //                   </h2>
// // //                   <div className="blog-img">
// // //                     {blogDetails?.image && (
// // //                       <img
// // //                         src={blogDetails?.image}
// // //                         className="image_blog"
// // //                         alt={blogDetails?.image_alt || blogDetails?.title || defaultAltText}
// // //                       decoding="async"  loading="lazy" />
// // //                     )}
// // //                   </div>
// // //                   <div className="details py-4">
// // //                   <p dangerouslySetInnerHTML={{ __html: blogDetails?.description }}></p>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //           <hr />
// // //         </main>
// // //       </MainLayout>
// // //     </div>
// // //   );
// // // };

// // // export default BlogDetail;



// // "use client"
// // import { SeoImg } from "@/app/components/SeoImg";
// // import { useEffect, useState } from "react";
// // import MainLayout from "../layouts/MainLayout";
// // import { toast } from "react-toastify";
// // import api from "@/utils/api";
// // import { defaultAltText } from "@/utils/helper";

// // const BlogDetail = () => {
// //   const [blogDetails, setBlogDetails] = useState({});
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const path = window.location.pathname;
// //     const slug = path.split('/').pop();
// //     const blogId = new URLSearchParams(window.location.search).get("id") ?? null;
// //     const fetchContentManagerPages = async () => {
// //       try {
// //         const endpoint = blogId ? `/cms-blog/${blogId}` : `/cms-blog/blog-slug/${slug}`;
// //         const response = await api.get(endpoint, {});

// //         if (response.data) {
// //           setBlogDetails(response.data);
// //           setLoading(false);
// //         }
// //       } catch (err) {
// //         toast.error(err.message ?? "Failed to fetch data. Please try again.");
// //         setLoading(false);
// //       }
// //     };

// //     fetchContentManagerPages();
// //   }, []);

// //   return (
// //     <div>
// //       <head>
// //         <title>{blogDetails?.seo_content?.meta_title ?? "My page title"}</title>
// //         <meta name="description" content={blogDetails?.seo_content?.meta_description ?? "Default description"} />
// //         <meta name="keywords" content={blogDetails?.seo_content?.meta_keywords ?? "Default keywords"} />
// //         <link rel="canonical" href={blogDetails?.seo_content?.canonical_url} />
// //         {blogDetails?.seo_content?.custom_code &&
// //           (<script dangerouslySetInnerHTML={{ __html: blogDetails?.seo_content?.custom_code ?? "" }}></script>
// //           )}
// //       </head>
// //       <MainLayout>
// //         <main>
// //           <div className="blog_deatil">
// //             <div className="container">
// //               <div className="row my-5 justify-content-center mx-0">
// //                 <div className="col-lg-10">
// //                   <h2 className="pb-3">
// //                     {blogDetails?.title }
// //                   </h2>
// //                   <div className="blog-img">
// //                     {blogDetails?.image && (
// //                       <SeoImg
// //                         src={blogDetails?.image}
// //                         className="image_blog"
// //                         alt={blogDetails?.image_alt || blogDetails?.title || defaultAltText}
// //                       decoding="async"  loading="lazy" />
// //                     )}
// //                   </div>
// //                   <div className="details py-4">
// //                   <p dangerouslySetInnerHTML={{ __html: blogDetails?.description }}></p>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //           <hr />
// //         </main>
// //       </MainLayout>
// //     </div>
// //   );
// // };

// // export default BlogDetail;



// // Server component: MainLayout loads async server components (header, footer),
// // so it must not be imported from a "use client" file.
// import MainLayout from "../layouts/MainLayout";
// import BlogDetailClient from "./BlogDetailClient";

// const API_BASE_URL = (
//   process.env.NODE_ENV === "development"
//     ? process.env.NEXT_PUBLIC_API_DEV_URL
//     : process.env.NEXT_PUBLIC_API_BASE_URL
// ) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// export async function generateMetadata({ searchParams }) {
//   const id = Number(searchParams?.id);
//   if (!id) return {};
//   try {
//     const res = await fetch(`${API_BASE_URL}/cms-blog/${id}`, { cache: "no-store" });
//     if (!res.ok) return {};
//     const blog = await res.json();
//     const seo = blog?.seo_content || {};
//     return {
//       title: seo.meta_title || blog?.title,
//       description: seo.meta_description || undefined,
//       keywords: seo.meta_keywords || undefined,
//       alternates: seo.canonical_url ? { canonical: seo.canonical_url } : undefined,
//     };
//   } catch {
//     return {};
//   }
// }

// export default function BlogDetailPage() {
//   return (
//     <MainLayout>
//       <BlogDetailClient />
//     </MainLayout>
//   );
// }




import { notFound, permanentRedirect } from "next/navigation";
import MainLayout from "../layouts/MainLayout";
import BlogDetailClient from "./BlogDetailClient";

const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
) || process.env.NEXT_PUBLIC_API_BASE_URL || "https://apidev.hcinterior.in";

// Returns { blog, missing }. An API outage is not treated as a missing blog.
async function getBlog(id) {
  if (!/^\d+$/.test(id || "")) return { blog: null, missing: true };
  try {
    const res = await fetch(`${API_BASE_URL}/cms-blog/${id}`, { cache: "no-store" });
    if (!res.ok) return { blog: null, missing: res.status === 404 };
    return { blog: await res.json(), missing: false };
  } catch {
    return { blog: null, missing: false };
  }
}

const getSlug = (blog) =>
  String(blog?.seo_content?.slug || "").trim().replace(/^\/+|\/+$/g, "");

export async function generateMetadata({ searchParams }) {
  const { blog } = await getBlog(searchParams?.id);
  const seo = blog?.seo_content || {};
  return {
    title: seo.meta_title || blog?.title,
    description: seo.meta_description || undefined,
    keywords: seo.meta_keywords || undefined,
    alternates: null, // never inherit the homepage canonical from the root layout
    robots: { index: false, follow: true }, // keep ID URLs out of Google
  };
}

export default async function BlogDetailPage({ searchParams }) {
  const { blog, missing } = await getBlog(searchParams?.id);
  if (missing) notFound();

  // Blog has its own URL: send the visitor there.
  const slug = getSlug(blog);
  if (slug) permanentRedirect(`/blog/${slug}`);

  // Blog has no URL yet: show it on /blog-detail?id=...
  return (
    <MainLayout>
      <BlogDetailClient />
    </MainLayout>
  );
}