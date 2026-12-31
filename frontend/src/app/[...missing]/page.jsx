import { notFound } from "next/navigation";

// Catches URLs with two or more parts that match no other route, so their 404 can have its own SEO.
export const dynamic = "force-dynamic";

export default function MissingPage() {
  notFound();
}
