// Parent city of a serving-area page, taken from the city groups in the footer
// (CMS > Manage Footer > link cloud).
import api from "./publicApi";
import { resolveCity, OTHER_GROUP } from "./servingCities";

const AREA_PAGE = /interior[\s-]*(designer|decorator)/i;

const toPath = (url) => {
    try {
        return new URL(String(url || "").trim(), "https://hcinterior.in").pathname.replace(/\/+$/, "") || "/";
    } catch {
        return "";
    }
};

const parseJson = (value) => {
    if (typeof value !== "string") return value;
    try { return JSON.parse(value); } catch { return null; }
};

// Every serving-area link of every footer profile
export const footerAreaLinks = (response) => {
    const record = Array.isArray(response) ? response[0] : response;
    let profiles = parseJson(record?.json_content);
    if (typeof profiles?.json_content === "string") profiles = parseJson(profiles.json_content);
    return Object.values(profiles || {})
        .flatMap((profile) => profile?.horizontalSections || [])
        .filter((section) => section?.type === "linkCloud" && section.groupByCity !== false)
        .flatMap((section) => section.cloudLinks || [])
        .filter((link) => link?.url && AREA_PAGE.test(`${link.label} ${link.url}`) && !toPath(link.url).startsWith("/blog"));
};

let request = null;
export const fetchFooterAreaLinks = () => {
    request = request || api.get("/cms-content/footer_profiles")
        .then((response) => footerAreaLinks(response.data))
        .catch(() => {
            request = null; // try again on the next page
            return [];
        });
    return request;
};

// Returns the breadcrumb items for "path", or "items" unchanged when the footer has nothing to add
export const applyFooterCity = (path, items, links, cityRoutes) => {
    const current = toPath(path);
    if (cityRoutes.some((route) => route.path === current)) return items; // main city page
    const link = links.find((entry) => toPath(entry.url) === current);
    if (!link) return items;

    const city = resolveCity(link);
    if (city === OTHER_GROUP) return items;

    // The city's main page: its "Interior Designers in <City>" link in the footer, else the known route
    const isMain = (entry) =>
        new RegExp(`^\\s*(best\\s+)?interior\\s+designers?\\s+in\\s+${city}\\s*$`, "i").test(entry.label);
    const main = links.find((entry) => resolveCity(entry) === city && isMain(entry));
    const route = cityRoutes.find((entry) => entry.city.toLowerCase() === city.toLowerCase());
    const href = main ? toPath(main.url) : route?.path;
    if (!href || href === current) return items;

    // Already right from the URL: keep its wording
    if (items.length === 3 && items[1].href === href) return items;

    let area = String(link.label).replace(/^.*?\b(designers?|decorators?)\s+in\s+/i, "").trim();
    if (!area.toLowerCase().includes(city.toLowerCase())) area = `${area} ${city}`;

    return [items[0], { label: `Interior Designers in ${city}`, href }, { label: area }];
};
