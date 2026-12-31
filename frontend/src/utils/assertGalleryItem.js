import { notFound } from "next/navigation";

const getBaseUrl = () =>
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

// Real 404 when the ?id= is missing, not a number, or has no item.
// An API outage or 5xx does NOT 404, so a valid page is never dropped by a temporary error.
export async function assertGalleryItem(id) {
  if (!/^\d+$/.test(String(id ?? ""))) notFound();

  let status;
  let body;
  try {
    const res = await fetch(`${getBaseUrl()}/cms-parent-child/by-id/${id}`, {
      next: { revalidate: 60 },
    });
    status = res.status;
    body = res.ok ? (await res.text()).trim() : null;
  } catch (error) {
    console.error(`Gallery item check ${id} failed:`, error);
    return;
  }

  // the API answers a missing item with 200 and an empty body
  if (status === 404 || body === "" || body === "null") notFound();
}
