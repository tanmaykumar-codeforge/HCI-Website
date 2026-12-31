// City grouping for footer "link cloud" sections (Serving Areas).
// Used by both the public footer and CMS > Manage Footer, so the CMS shows exactly what the site will do.

export const SERVING_CITIES = ["Noida", "Gurgaon", "Ghaziabad", "Delhi", "Faridabad"];
export const OTHER_GROUP = "More Areas";

// City names are checked first, so "Dwarka Expressway, Gurgaon" goes to Gurgaon.
const CITY_NAMES = [
  ["Noida", /noida/i],
  ["Gurgaon", /gurgaon|gurugram|manesar/i],
  ["Ghaziabad", /ghaziabad/i],
  ["Faridabad", /faridabad/i],
  ["Delhi", /delhi/i],
];

// Localities, used only when no city name is present.
const LOCALITIES = [
  ["Ghaziabad", /indirapuram|vaishali|vasundhara|raj[\s-]?nagar|crossings?[\s-]?republi[kc]|kaushambi/i],
  ["Gurgaon", /golf[\s-]?course|dlf[\s-]?phase|sohna/i],
  ["Delhi", /dwarka|saket|rohini|vasant[\s-]?(kunj|vihar)|janakpuri|pitampura/i],
];

const match = (rules, text) => rules.find(([, re]) => re.test(text))?.[0];

export const detectCity = (link = {}) => {
  const label = String(link.label || "");
  const url = String(link.url || "");
  return match(CITY_NAMES, label) || match(CITY_NAMES, url) ||
    match(LOCALITIES, label) || match(LOCALITIES, url) || "";
};

// The city picked in the CMS wins; a blank field means auto-detect.
export const resolveCity = (link = {}) => {
  const chosen = String(link.city || "").trim();
  if (!chosen) return detectCity(link) || OTHER_GROUP;
  return SERVING_CITIES.find((c) => c.toLowerCase() === chosen.toLowerCase()) || chosen;
};

// [{ city, links }] in the order: standard cities, custom cities, "More Areas".
export const groupByCity = (links = []) => {
  const groups = new Map();
  links
    .filter((link) => String(link?.label || "").trim())
    .forEach((link) => {
      const city = resolveCity(link);
      if (!groups.has(city)) groups.set(city, []);
      groups.get(city).push(link);
    });

  const rank = (city) => {
    if (city === OTHER_GROUP) return SERVING_CITIES.length + 1;
    const i = SERVING_CITIES.indexOf(city);
    return i === -1 ? SERVING_CITIES.length : i;
  };

  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([city, items]) => ({ city, links: items }));
};
