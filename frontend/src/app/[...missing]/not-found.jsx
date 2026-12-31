import { headers } from "next/headers";
import NotFound from "../not-found";
import { getNotFoundMetadata } from "@/utils/notFoundMetadata";

// headers() is safe only here: this segment is always dynamic. In app/not-found.jsx it breaks cached pages.
export async function generateMetadata() {
  return getNotFoundMetadata(headers().get("x-hc-path") || "");
}

export default NotFound;
