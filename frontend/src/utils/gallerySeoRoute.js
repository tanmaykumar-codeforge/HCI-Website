// import api from "@/utils/api";
// import { seoPathKey } from "@/app/components/ManageSeoButton";

// const key = (v) => seoPathKey(v, true);

// // Same walk as SeoTagService.urlTrail on the backend: original URL -> current URL
// const urlTrail = (start, rules) => {
//     const trail = [key(start)];
//     for (let hop = 0; hop < 10; hop += 1) {
//         const current = trail[trail.length - 1];
//         let next = rules.find((r) => key(r.old_url) === current)?.new_url;
//         if (!next) {
//             const parent = rules.find((r) => {
//                 const from = key(r.old_url);
//                 return !from.includes("?") && !r.new_url.includes("?") &&
//                     (current.startsWith(`${from}/`) || current.startsWith(`${from}?`));
//             });
//             if (parent) next = parent.new_url.replace(/\/+$/, "") + current.slice(key(parent.old_url).length);
//         }
//         if (!next || trail.includes(key(next))) break;
//         trail.push(key(next));
//     }
//     return trail;
// };

// const activeRewrites = async () => {
//     const { data } = await api.get("/redirects/active");
//     return (data || []).filter((r) => [true, 1, "1"].includes(r.is_url_rewrite));
// };

// /** Live URL of a normal page after URL Changes, plus its older URLs. */
// export async function resolvePageSeoRoute(path) {
//     const trail = urlTrail(path, await activeRewrites());
//     return { route: trail[trail.length - 1], aliases: trail.slice(0, -1).reverse() };
// }

// /** Live public URL of one gallery item (slug + URL Changes), plus its older URLs. */
// export async function resolveGallerySeoRoute(basePath, id) {
//     const center = basePath.match(/^\/experience-center\/(experience-center-[a-z0-9-]+)\/gallery$/);
//     const entityType = center ? `center~${center[1]}` : basePath.slice(1).replace(/\//g, "-");

//     const [slugRes, redirectRes] = await Promise.all([
//         api.get("/slug-edit/by-entity", { params: { entityType, entityId: id } }),
//         api.get("/redirects/active"),
//     ]);
//     const rules = (redirectRes.data || []).filter((r) => [true, 1, "1"].includes(r.is_url_rewrite));

//     const idTrail = urlTrail(`${basePath}?id=${id}`, rules);
//     const slugTrail = slugRes.data?.canonical ? urlTrail(slugRes.data.canonical, rules) : [];
//     // a URL Change made for this exact ?id= wins over the slug (same order as middleware)
//     const hasItemRule = idTrail.some((u) => u.includes("?") && rules.some((r) => key(r.old_url) === u));
//     const liveTrail = hasItemRule || !slugTrail.length ? idTrail : slugTrail;

//     const route = liveTrail[liveTrail.length - 1];
//     const aliases = [...new Set([...slugTrail].reverse().concat([...idTrail].reverse()))].filter((u) => u !== route);
//     return { route, aliases };
// }





import api from "@/utils/api";
import { seoPathKey } from "@/app/components/ManageSeoButton";

const key = (v) => seoPathKey(v, true);

// Pages renamed in code (folder name), which URL Changes cannot know about: new -> old
export const RENAMED_ROUTES = {
    "/experience-center-noida": "/experience-center",
    "/experience-center-noida/gallery": "/experience-center/gallery",
};

// Same walk as SeoTagService.urlTrail on the backend: original URL -> current URL
const urlTrail = (start, rules) => {
    const trail = [key(start)];
    for (let hop = 0; hop < 10; hop += 1) {
        const current = trail[trail.length - 1];
        let next = rules.find((r) => key(r.old_url) === current)?.new_url;
        if (!next) {
            const parent = rules.find((r) => {
                const from = key(r.old_url);
                return !from.includes("?") && !r.new_url.includes("?") &&
                    (current.startsWith(`${from}/`) || current.startsWith(`${from}?`));
            });
            if (parent) next = parent.new_url.replace(/\/+$/, "") + current.slice(key(parent.old_url).length);
        }
        if (!next || trail.includes(key(next))) break;
        trail.push(key(next));
    }
    return trail;
};

const activeRewrites = async () => {
    const { data } = await api.get("/redirects/active");
    return (data || []).filter((r) => [true, 1, "1"].includes(r.is_url_rewrite));
};

/** Live URL of a normal page after URL Changes, plus its older URLs. */
export async function resolvePageSeoRoute(path) {
    const trail = urlTrail(path, await activeRewrites());
    const old = RENAMED_ROUTES[key(path)];
    return { route: trail[trail.length - 1], aliases: [...trail.slice(0, -1).reverse(), ...(old ? [old] : [])] };
}

/** Live public URL of one gallery item (slug + URL Changes), plus its older URLs. */
export async function resolveGallerySeoRoute(basePath, id) {
    const center = basePath.match(/^\/experience-center\/(experience-center-[a-z0-9-]+)\/gallery$/);
    const entityType = center ? `center~${center[1]}` : basePath.slice(1).replace(/\//g, "-");

    const [slugRes, redirectRes] = await Promise.all([
        api.get("/slug-edit/by-entity", { params: { entityType, entityId: id } }),
        api.get("/redirects/active"),
    ]);
    const rules = (redirectRes.data || []).filter((r) => [true, 1, "1"].includes(r.is_url_rewrite));

    const idTrail = urlTrail(`${basePath}?id=${id}`, rules);
    const slugTrail = slugRes.data?.canonical ? urlTrail(slugRes.data.canonical, rules) : [];
    // a URL Change made for this exact ?id= wins over the slug (same order as middleware)
    const hasItemRule = idTrail.some((u) => u.includes("?") && rules.some((r) => key(r.old_url) === u));
    const liveTrail = hasItemRule || !slugTrail.length ? idTrail : slugTrail;

    const route = liveTrail[liveTrail.length - 1];
    const aliases = [...new Set([...slugTrail].reverse().concat([...idTrail].reverse()))].filter((u) => u !== route);
    if (RENAMED_ROUTES[basePath]) aliases.push(`${RENAMED_ROUTES[basePath]}?id=${id}`);
    return { route, aliases };
}