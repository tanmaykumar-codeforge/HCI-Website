"use client";

// Only the CMS / admin screens use Redux, so public pages do not download it
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const ClientProvider = dynamic(() => import("../../store/ClientProvider"));

// Every route that reads the Redux store. Add new admin routes here.
const ADMIN_ROUTES =
  /^\/(cms|dashboard|login|register|profile|users|leads|queries|queries-form|user-queries|contact-us-form|content|blogs|manage-job|job-application|product-form|experience-form|estimator-for-home\/setup|design-your-dream-space\/estimator-for-home\/setup)(\/|$)/;

export default function StoreGate({ children }) {
  const pathname = usePathname();
  return ADMIN_ROUTES.test(pathname || "") ? <ClientProvider>{children}</ClientProvider> : children;
}