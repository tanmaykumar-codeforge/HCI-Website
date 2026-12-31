// "use client";
// import React, { useRef, useState } from "react";
// import { FaStore } from "react-icons/fa";

// const mapFor = (loc) =>
//   /^https:\/\//i.test(loc.mapSrc || "")
//     ? loc.mapSrc
//     : `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;

// /** Experience centres with photos and one map. headingHtml is already sanitised on the server. */
// export default function LocationsBlock({ locations, headingHtml }) {
//   const [activeId, setActiveId] = useState(null);
//   const mapRef = useRef(null);
//   if (!locations.length) return null;
//   const active = locations.find((l) => l.id === activeId) || locations[0];

//   const showOnMap = (id) => {
//     setActiveId(id);
//     mapRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
//   };

//   return (
//     <section className="container pb-5 locations">
//       <div className="mb-4" dangerouslySetInnerHTML={{ __html: headingHtml }} />
//       <div className="row g-4">
//         <div className="col-lg-7">
//           <div className="row g-4">
//             {locations.map((loc) => (
//               <div className="col-sm-6 location-col" key={loc.id}>
//                 <article className={`location-card${loc.id === active.id ? " is-active" : ""}`}>
//                   {loc.image ? (
//                     <img className="location-photo" src={loc.image} alt={`${loc.name} experience center`} loading="lazy" width="400" height="300" />
//                   ) : (
//                     <div className="location-photo" aria-hidden="true"><FaStore /></div>
//                   )}
//                   <div className="location-body">
//                     <h3>{loc.name}</h3>
//                     <address>{loc.address}</address>
//                     <div className="location-actions">
//                       <button type="button" aria-pressed={loc.id === active.id} onClick={() => showOnMap(loc.id)}>Show on map</button>
//                       <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`} target="_blank" rel="noopener noreferrer">Directions</a>
//                       {loc.pageUrl && <a href={loc.pageUrl}>View center</a>}
//                     </div>
//                   </div>
//                 </article>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="col-lg-5">
//           <iframe
//             ref={mapRef}
//             className="location-map"
//             src={mapFor(active)}
//             title={`Map of ${active.name}`}
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }





"use client";
import React, { useRef, useState } from "react";
import { FaStore } from "@/app/components/publicIcons";

const mapFor = (loc) =>
  /^https:\/\//i.test(loc.mapSrc || "")
    ? loc.mapSrc
    : `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;

/** Experience centres with photos and one map. headingHtml is already sanitised on the server. */
export default function LocationsBlock({ locations, headingHtml }) {
  const [activeId, setActiveId] = useState(null);
  const mapRef = useRef(null);
  if (!locations.length) return null;
  const active = locations.find((l) => l.id === activeId) || locations[0];

  const showOnMap = (id) => {
    setActiveId(id);
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className="container pb-5 locations">
      <div className="mb-4" dangerouslySetInnerHTML={{ __html: headingHtml }} />
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="row g-4">
            {locations.map((loc) => (
              <div className="col-sm-6 location-col" key={loc.id}>
                <article className={`location-card${loc.id === active.id ? " is-active" : ""}`}>
                  {loc.image ? (
                    <img className="location-photo" src={loc.image} alt={`${loc.name} experience center`} loading="lazy" width="400" height="300" />
                  ) : (
                    <div className="location-photo" aria-hidden="true"><FaStore /></div>
                  )}
                  <div className="location-body">
                    <h3>{loc.name}</h3>
                    <address>{loc.address}</address>
                    <div className="location-actions">
                      <button type="button" aria-pressed={loc.id === active.id} onClick={() => showOnMap(loc.id)}>Show on map</button>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`} target="_blank" rel="noopener noreferrer">Directions</a>
                      {loc.pageUrl && <a href={loc.pageUrl}>View center</a>}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-5">
          <iframe
            ref={mapRef}
            className="location-map"
            src={mapFor(active)}
            title={`Map of ${active.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
