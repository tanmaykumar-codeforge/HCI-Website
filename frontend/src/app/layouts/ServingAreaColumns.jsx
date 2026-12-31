"use client";
import { realHref } from "@/utils/realHref";
import { useId, useState } from "react";

// Desktop: one row per city (name, then its link cloud). Below 992px: the rows are collapsible.
// Links are always in the HTML (only hidden with CSS), so search engines can still follow them.
export default function ServingAreaColumns({ groups }) {
  const [openCity, setOpenCity] = useState(null);
  const baseId = useId();

  return (
    <div className="serving-cities">
      {groups.map(({ city, links }, i) => {
        const open = openCity === city;
        const listId = `${baseId}-${i}`;
        return (
          <div key={city} className={`serving-city ${open ? "is-open" : ""}`}>
            <p className="serving-city-title d-none d-lg-block">{city}</p>
            <button
              type="button"
              className="serving-city-toggle d-lg-none"
              aria-expanded={open}
              aria-controls={listId}
              onClick={() => setOpenCity(open ? null : city)}
            >
              <span>{city}</span>
              <span aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
            <div id={listId} className="serving-city-list footer-linkcloud-container">
              {links.map((link, li) => (
                <span key={li} className="cloud-link-item">
                  {realHref(link.url) ? <a href={link.url}>{link.label}</a> : <span>{link.label}</span>}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
