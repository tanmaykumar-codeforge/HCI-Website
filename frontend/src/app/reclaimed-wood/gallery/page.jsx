// // import GalleryClient from "./GalleryClient";
// // import JsonLd from "../../components/JsonLd";
// // import MainLayout from "../../layouts/MainLayout";
// // import { buildGalleryMetadata, getGallerySeo } from "@/utils/gallerySeo";

// // export async function generateMetadata({ searchParams }) {
// //   const id = searchParams?.id;
// //   return buildGalleryMetadata({
// //     basePath: "/reclaimed-wood/gallery",
// //     id,
// //     itemApi: `/cms-parent-child/by-id/${id}`,
// //   });
// // }

// // export default async function GalleryPage({ searchParams }) {
// //    const id = searchParams?.id;
// //   const seo = await getGallerySeo({ basePath: "/reclaimed-wood/gallery", id });

// //   return (
// //      <MainLayout>
// //       <JsonLd data={seo?.custom_schema} />
// //       <GalleryClient />
// //     </MainLayout>
// //   );
// // }




// import GalleryClient from "./GalleryClient";
// import JsonLd from "../../components/JsonLd";
// import MainLayout from "../../layouts/MainLayout";
// import { buildGalleryMetadata, getGallerySeo } from "@/utils/gallerySeo";

// export async function generateMetadata({ searchParams }) {
//   const id = searchParams?.id;
//   return buildGalleryMetadata({
//     basePath: "/reclaimed-wood/gallery",
//     id,
//     itemApi: `/cms-parent-child/by-id/${id}`,
//   });
// }

// export default async function GalleryPage({ searchParams }) {
//    const id = searchParams?.id;
//   const seo = await getGallerySeo({ basePath: "/reclaimed-wood/gallery", id });

//   return (
//      <MainLayout>
//       <JsonLd data={seo?.custom_schema} />
//       <GalleryClient key={id} galleryId={id} />
//     </MainLayout>
//   );
// }



import { assertGalleryItem } from "@/utils/assertGalleryItem";
import GalleryClient from "./GalleryClient";
import JsonLd from "../../components/JsonLd";
import MainLayout from "../../layouts/MainLayout";
import { buildGalleryMetadata, getGallerySeo } from "@/utils/gallerySeo";

export async function generateMetadata({ searchParams }) {
  const id = searchParams?.id;
  return buildGalleryMetadata({
    basePath: "/reclaimed-wood/gallery",
    id,
    itemApi: `/cms-parent-child/by-id/${id}`,
  });
}

export default async function GalleryPage({ searchParams }) {
   const id = searchParams?.id;
  await assertGalleryItem(id); // missing or wrong id -> real 404
  const seo = await getGallerySeo({ basePath: "/reclaimed-wood/gallery", id });

  return (
     <MainLayout>
      <JsonLd data={seo?.custom_schema} />
      <GalleryClient key={id} galleryId={id} />
    </MainLayout>
  );
}