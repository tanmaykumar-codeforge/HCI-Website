"use client";
import React, { useEffect, useState } from "react";
// Small fetch client: public gallery pages do not need Axios or the CMS editor code.
import api from "@/utils/publicApi";
import { hasContent, RichHtml } from "./richHtml";

/** Public parent gallery page: content below the banner. Renders nothing until something is saved. */
export function GalleryPageContent({ pageKey }) {
  const [html, setHtml] = useState("");
  useEffect(() => {
    api
      .get(`/cms-gallery-design/manage-banner?key=${pageKey}`)
      .then((res) => setHtml(res.data?.page_content || ""))
      .catch((err) => console.error("Gallery content fetch failed:", err));
  }, [pageKey]);
  return hasContent(html) ? <RichHtml html={html} className="container my-4" /> : null;
}
