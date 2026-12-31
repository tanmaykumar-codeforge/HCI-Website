import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CmsContent, PageType } from '../cms_content/entities/cms_content.entity';
import { CmsGalleryDesign } from '../cms-gallery-design/entities/cms-gallery-design.entity';
import { CmsPage } from '../cms-pages/entities/cms-page.entity';
import { normalizePagePath } from './page-media.service';

/**
 * Banner heading / description of a page, read from and written to the SAME record its own CMS screen uses,
 * so Featured Image, Manage Banner, Manage Heading and the page editors always show the same text.
 */
type Source =
  | { type: 'banner'; key: string }                 // Manage Banner
  | { type: 'section'; key: string }                // Manage Heading, Description and Banner
  | { type: 'content'; page: string; heading: string; description: string; label: string; href: string }
  | { type: 'career' }                              // Manage Career (formatted header)
  | { type: 'contact' };                            // Manage Contact Us (formatted banner)

const banner = (key: string): Source => ({ type: 'banner', key });
const section = (key: string): Source => ({ type: 'section', key });
const content = (page: string, label: string, href: string, heading = 'bannerHeading', description = 'bannerDescription'): Source =>
  ({ type: 'content', page, label, href, heading, description });

const SOURCES: Record<string, Source> = {
  '/design-idea': banner('design_idea'),
  '/awards': banner('award_gallery'),
  '/award-gallery': banner('award_galleries'),
  '/team': banner('team'),
  '/term-and-condition': banner('terms_and_condition'),
  '/privacy-policy': banner('privacy_policy'),
  '/cancelletion-policy': banner('cancellation_policy'),
  '/warranty-assurance': banner('warranty'),
  '/refer-and-earn': banner('refer_and_earn'),
  '/faq': banner('faq'),
  '/designer-choice': section('designer_choice'),
  '/product': section('our_product'),
  '/residential-projects': section('residential_projects'),
  '/luxury-projects': section('luxury_projects'),
  '/ready-togo-design': section('ready_to_go_design'),
  '/wallpaper': section('wallpaper'),
  '/spacesaving-furniture': section('space_saving_furniture'),
  '/sustainable-furniture': section('sustainable_furniture'),
  '/furniture': section('furniture'),
  '/blog': section('blogs'),
  '/rattan': section('rattan'),
  '/reclaimed-wood': section('reclaimed_wood'),
  '/about-us': content('about_us', 'About Us', '/cms/about-us', 'banner_heading', 'banner_description'),
  '/how-its-works': content('how_it_works', 'How It Works', '/cms/how-its-works'),
  '/what-we-offer': content('redirect_what_we_offer', 'What We Offer', '/cms/what-we-offer'),
  '/services': content('services_page', 'Manage Services', '/cms/manage-services'),
  '/career': { type: 'career' },
  '/contact': { type: 'contact' },
};

/* ---- formatted (rich text) banners: only the first heading and the paragraph after it are synced ---- */
const HEADING = /(<(h[1-6])\b[^>]*>)([\s\S]*?)(<\/\2>)/i;
const PARAGRAPH = /(<p\b[^>]*>)([\s\S]*?)(<\/p>)/i;
const CAREER_BOX = /<section\b[^>]*\bhc-banner-box\b[^>]*>[\s\S]*?<\/section>/i;
const CAREER_SPLIT = /<hr\b[^>]*\bhc-banner-split\b[^>]*>/i;

const plain = (html = '') =>
  html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const readRich = (html: string) => {
  const h = html.match(HEADING);
  const p = html.slice(h ? h.index + h[0].length : 0).match(PARAGRAPH);
  return { heading: plain(h?.[3]), description: plain(p?.[2]) };
};

/** A line that did not change is left untouched, so its formatting is kept. */
const writeRich = (html: string, heading: string, description: string) => {
  const old = readRich(html);
  let out = html;
  if (heading !== old.heading) {
    out = HEADING.test(out)
      ? out.replace(HEADING, (_m, open, _tag, _inner, close) => open + escape(heading) + close)
      : `<h1 style="text-align:center">${escape(heading)}</h1>${out}`;
  }
  if (description !== old.description) {
    const h = out.match(HEADING);
    const at = h ? h.index + h[0].length : 0;
    let rest = out.slice(at);
    rest = PARAGRAPH.test(rest)
      ? rest.replace(PARAGRAPH, (_m, open, _inner, close) => open + escape(description) + close)
      : `<p style="text-align:center">${escape(description)}</p>${rest}`;
    out = out.slice(0, at) + rest;
  }
  return out;
};

/** The part of the career header that is drawn on the banner photo. */
const careerBanner = (html: string): string | null => {
  const box = html.match(CAREER_BOX);
  if (box) return box[0].replace(/^<section\b[^>]*>|<\/section>$/gi, '');
  return CAREER_SPLIT.test(html) ? html.split(CAREER_SPLIT)[0] : null;
};

const parse = (value: any): any => {
  if (typeof value !== 'string') return value || {};
  try { return JSON.parse(value) || {}; } catch { return {}; }
};

@Injectable()
export class BannerTextService {
  constructor(
    @InjectRepository(CmsContent) private readonly contentRepo: Repository<CmsContent>,
    @InjectRepository(CmsGalleryDesign) private readonly galleryRepo: Repository<CmsGalleryDesign>,
    @InjectRepository(CmsPage) private readonly pageRepo: Repository<CmsPage>,
  ) {}

  private latest(page: string) {
    return this.contentRepo.findOne({ where: { page_type: page as PageType }, order: { id: 'DESC' } });
  }

  private bannerRow(key: string) {
    return this.galleryRepo.findOne({ where: { is_manage_banner: true, banner_key: key } as any });
  }

  /** City pages and other CMS pages are matched by their SEO slug, like the public site does. */
  private async cmsPage(path: string): Promise<any> {
    const slug = normalizePagePath(path).slice(1);
    if (!slug || slug.includes('/')) return null;
    const pages: any[] = await this.pageRepo.find();
    return pages.find((p) => p.seo_content?.slug === slug) || null;
  }

  async get(path: string) {
    const source = SOURCES[normalizePagePath(path)];
    if (!source) {
      const page = await this.cmsPage(path);
      if (!page) return { supported: false };
      return {
        supported: true, label: 'CMS Pages', href: '/cms/pages',
        heading: page.banner_title || '', description: page.banner_subtitle || '',
      };
    }

    if (source.type === 'career') {
      const json = parse((await this.latest('redirect_career'))?.json_content);
      const part = careerBanner(json.headerHtml || '');
      return {
        supported: true, rich: true, label: 'Manage Career', href: '/cms/career',
        ...(part === null ? { heading: json.bgHeading || '', description: '' } : readRich(part)),
      };
    }
    if (source.type === 'contact') {
      const data = parse((await this.latest('contact_page'))?.json_content).banner || {};
      return {
        supported: true, rich: true, label: 'Manage Contact Us', href: '/cms/contact-us',
        ...(typeof data.html === 'string'
          ? readRich(data.html)
          : { heading: data.heading || '', description: data.description || '' }),
      };
    }

    if (source.type === 'banner') {
      const row: any = await this.bannerRow(source.key);
      return {
        supported: true, label: 'Manage Banner', href: '/cms/manage-banner',
        heading: row?.banner_heading || '', description: row?.banner_description || '',
      };
    }
    if (source.type === 'section') {
      const record = await this.latest('manage_heading_description');
      const data = parse(record?.json_content).sections?.[source.key] || {};
      return {
        supported: true, label: 'Manage Heading, Description and Banner', href: '/cms/manage-heading-and-description',
        heading: data.headingText || '', description: data.descriptionText || '',
      };
    }
    const json = parse((await this.latest(source.page))?.json_content);
    return {
      supported: true, label: source.label, href: source.href,
      heading: json.banner?.heading ?? json[source.heading] ?? '',
      description: json.banner?.description ?? json[source.description] ?? '',
    };
  }

  /** Changes only the two text values; every other field of the record is kept. */
  async save(body: any) {
    const source = SOURCES[normalizePagePath(body?.page_path)];
    const heading = String(body.heading ?? '').trim().slice(0, 255);
    const description = String(body.description ?? '').trim().slice(0, 2000);

    if (!source) {
      const page = await this.cmsPage(body?.page_path);
      if (!page) throw new BadRequestException('This page has no editable banner text.');
      await this.pageRepo.update(page.id, { banner_title: heading, banner_subtitle: description.slice(0, 255) } as any);
      return this.get(body.page_path);
    }

    if (source.type === 'banner') {
      let row: any = await this.bannerRow(source.key);
      if (!row) {
        // Same placeholder row Manage Banner creates the first time
        row = await this.galleryRepo.save(this.galleryRepo.create({
          title: 'Banner Config', description: 'Reserved record for banner management',
          room_dimension: 'N/A', image: 'placeholder.jpg', is_manage_banner: true, banner_key: source.key,
        } as any));
      }
      await this.galleryRepo.update(row.id, { banner_heading: heading, banner_description: description } as any);
      return this.get(body.page_path);
    }

    const page =
      source.type === 'section' ? 'manage_heading_description'
      : source.type === 'career' ? 'redirect_career'
      : source.type === 'contact' ? 'contact_page'
      : source.page;
    const record = (await this.latest(page)) || this.contentRepo.create({ page_type: page as PageType, json_content: {} });
    const json = parse(record.json_content);

    if (source.type === 'section') {
      json.sections = json.sections || {};
      json.sections[source.key] = { ...json.sections[source.key], headingText: heading, descriptionText: description };
    } else if (source.type === 'career') {
      const html: string = json.headerHtml || '';
      const part = careerBanner(html);
      if (part !== null) {
        json.headerHtml = html.replace(part, () => writeRich(part, heading, description));
      } else if (description) {
        throw new BadRequestException('Open Manage Career and press Save once, then add the banner description here.');
      } else {
        json.bgHeading = heading;
      }
    } else if (source.type === 'contact') {
      const data = json.banner || {};
      json.banner = typeof data.html === 'string'
        ? { ...data, html: writeRich(data.html, heading, description) }
        : { ...data, heading, description };
    } else {
      json[source.heading] = heading;
      json[source.description] = description;
      if (json.banner) json.banner = { ...json.banner, heading, description };
    }
    record.json_content = json;
    await this.contentRepo.save(record);
    return this.get(body.page_path);
  }
}