// // Task 45: the Experience Center list in CMS > Contact Page is the master list.
// // Used by the Contact page and header menu. Safe on server and client.
// const str = (v) => (typeof v === "string" ? v.trim() : "");
// const TITLE = /experience\s*cent(er|re)/i;

// export const shortName = (name) => str(name).replace(/\s*\(.*?\)\s*/g, " ").trim();

// const cityKey = (text) => {
//   const t = String(text || "").toLowerCase();
//   if (/new[\s-]*delhi/.test(t)) return "new-delhi";
//   if (/noida[\s-]*ext/.test(t)) return "noida-extension";
//   if (/gurugram|gurgaon/.test(t)) return "gurugram";
//   if (/faridabad/.test(t)) return "faridabad";
//   if (/noida/.test(t)) return "noida";
//   return "";
// };

// const DEFAULT_PAGES = {
//   "new-delhi": "/experience-center-new-delhi/",
//   "noida-extension": "/experience-center-noida-extension/",
//   gurugram: "/experience-center-gurugram/",
//   faridabad: "/experience-center-faridabad/",
//   noida: "/experience-center/",
// };

// export const centerPageUrl = (center) => {
//   const own = str(center?.pageUrl);
//   if (/^(\/(?!\/)|https?:\/\/)\S*$/i.test(own)) return own;
//   return DEFAULT_PAGES[cityKey(center?.heading)] || "";
// };

// /** Centres for the header menu, from the parsed contact_page JSON (empty when sync is off). */
// export function getSyncedCenters(content) {
//   const ec = content?.experienceCenters || {};
//   if (ec.syncSiteWide !== true || !Array.isArray(ec.centers)) return [];
//   return ec.centers.filter((c) => str(c?.heading));
// }

// export function applyCentersToMenu(menu, centers) {
//   if (!centers?.length || !Array.isArray(menu)) return menu;
//   return menu.map((item) =>
//     TITLE.test(item?.label || "") && Array.isArray(item.dropdown)
//       ? {
//           ...item,
//           dropdown: centers.map((c) => ({
//             label: `Experience Center ${shortName(c.heading)}`,
//             href: centerPageUrl(c) || "/contact",
//           })),
//         }
//       : item
//   );
// }





// Task 45: the Experience Center list in CMS > Contact Page is the master list.
// Used by the Contact page and header menu. Safe on server and client.
const str = (v) => (typeof v === "string" ? v.trim() : "");
const TITLE = /experience\s*cent(er|re)/i;

export const shortName = (name) => str(name).replace(/\s*\(.*?\)\s*/g, " ").trim();

const cityKey = (text) => {
  const t = String(text || "").toLowerCase();
  if (/new[\s-]*delhi/.test(t)) return "new-delhi";
  if (/noida[\s-]*ext/.test(t)) return "noida-extension";
  if (/gurugram|gurgaon/.test(t)) return "gurugram";
  if (/faridabad/.test(t)) return "faridabad";
  if (/noida/.test(t)) return "noida";
  return "";
};

const DEFAULT_PAGES = {
  "new-delhi": "/experience-center-new-delhi/",
  "noida-extension": "/experience-center-noida-extension/",
  gurugram: "/experience-center-gurugram/",
  faridabad: "/experience-center-faridabad/",
  noida: "/experience-center-noida",
};

export const centerPageUrl = (center) => {
  const own = str(center?.pageUrl);
  if (/^(\/(?!\/)|https?:\/\/)\S*$/i.test(own)) return own;
  return DEFAULT_PAGES[cityKey(center?.heading)] || "";
};

/** Centres for the header menu, from the parsed contact_page JSON (empty when sync is off). */
export function getSyncedCenters(content) {
  const ec = content?.experienceCenters || {};
  if (ec.syncSiteWide !== true || !Array.isArray(ec.centers)) return [];
  return ec.centers.filter((c) => str(c?.heading));
}

export function applyCentersToMenu(menu, centers) {
  if (!centers?.length || !Array.isArray(menu)) return menu;
  return menu.map((item) =>
    TITLE.test(item?.label || "") && Array.isArray(item.dropdown)
      ? {
          ...item,
          dropdown: centers.map((c) => ({
            label: `Experience Center ${shortName(c.heading)}`,
            href: centerPageUrl(c) || "/contact",
          })),
        }
      : item
  );
}
