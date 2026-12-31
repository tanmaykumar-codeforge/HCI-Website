import { Repository } from 'typeorm';
import { Redirect } from '../redirects/entity/redirect.entity';
import { SeoTag } from './entities/seo_tag.entity';

const SITE = 'https://hcinterior.in';
type UrlPair = { old_url: string; new_url: string };

const clean = (value: string) => {
  const [raw, ...query] = String(value || '').trim()
    .replace(/^https?:\/\/(www\.)?hcinterior\.in/i, '')
    .split('#')[0]
    .split('?');
  let path = raw.startsWith('/') ? raw : `/${raw}`;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return query.length ? `${path}?${query.join('?')}` : path;
};
const key = (value: string) => clean(value).toLowerCase();

/** Applies one URL change to a path (exact URL, or a child of a changed parent URL). */
const applyRule = (path: string, from: string, to: string): string | null => {
  const current = path.toLowerCase();
  const source = key(from);
  if (current === source) return clean(to);
  if (
    !source.includes('?') && !to.includes('?') &&
    (current.startsWith(`${source}/`) || current.startsWith(`${source}?`))
  ) {
    return clean(to).replace(/\/$/, '') + path.slice(source.length);
  }
  return null;
};

const follow = (path: string, rules: UrlPair[]) => {
  const seen = new Set([path.toLowerCase()]);
  let current = path;
  for (let hop = 0; hop < 10; hop += 1) {
    const exact = rules.find((r) => key(r.old_url) === current.toLowerCase());
    const next = exact
      ? clean(exact.new_url)
      : rules.map((r) => applyRule(current, r.old_url, r.new_url)).find(Boolean);
    if (!next || seen.has(next.toLowerCase())) break;
    seen.add(next.toLowerCase());
    current = next;
  }
  return current;
};

const activeRewrites = (redirects: Repository<Redirect>) =>
  redirects.find({ where: { is_active: true, is_url_rewrite: true } });

/**
 * Moves SEO records (target path + canonical) to the current URL.
 * `reverted` = URL changes that were just edited, disabled or deleted.
 */
export async function moveSeoRoutes(
  seoTags: Repository<SeoTag>,
  redirects: Repository<Redirect>,
  reverted: UrlPair[] = [],
) {
  const rules = await activeRewrites(redirects);
  const rows = await seoTags.find({ order: { updated_at: 'DESC', id: 'DESC' } });
  const moves = rows
    .filter((row) => !['__sitemap_manager__', '/404'].includes(row.page_name))
    .map((row) => {
      const from = clean(row.page_name);
      let base = from;
      for (const r of reverted) base = applyRule(base, r.new_url, r.old_url) ?? base;
      return { row, from, to: follow(base, rules) };
    })
    .filter((m) => m.from.toLowerCase() !== m.to.toLowerCase());

  const moving = new Set(moves.map((m) => m.row.id));
  const taken = new Set(rows.filter((r) => !moving.has(r.id)).map((r) => key(r.page_name)));
  const changed: SeoTag[] = [];
  for (const { row, from, to } of moves) {
    // never overwrite a record that already belongs to the target URL
    if (taken.has(to.toLowerCase())) continue;
    taken.add(to.toLowerCase());
    if (row.canonical_url && key(row.canonical_url) === from.toLowerCase()) {
      row.canonical_url = /^https?:/i.test(row.canonical_url) ? `${SITE}${to}` : to;
    }
    row.page_name = to;
    changed.push(row);
  }
  if (changed.length) await seoTags.save(changed);
  return changed.length;
}

/** The given page_name candidates plus the URLs they have been moved to. */
export async function withMovedUrls(seoTags: Repository<SeoTag>, candidates: string[]) {
  const rules = await activeRewrites(seoTags.manager.getRepository(Redirect));
  return [...new Set([...candidates, ...candidates.map((c) => follow(clean(c), rules))])];
}
