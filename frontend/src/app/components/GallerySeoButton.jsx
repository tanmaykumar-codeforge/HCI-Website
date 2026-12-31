"use client";
import ManageSeoButton from "@/app/components/ManageSeoButton";
import { resolveGallerySeoRoute } from "@/utils/gallerySeoRoute";

export default function GallerySeoButton({ basePath, id, className = "btn btn-info text-white me-1" }) {
    if (!basePath || !id) return null;
    return (
        <ManageSeoButton
            keepQuery
            className={className}
            resolveRoute={() => resolveGallerySeoRoute(basePath, id)}
        />
    );
}