import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { fetchCmsProjects } from './cms';

export type MediaSrc = ImageMetadata | string;

export interface FrontProject {
  id: string;
  name: string;
  type: string;
  location: string;
  year: number | null;
  areaM2: number | null;
  client?: string;
  scope: string;
  summary: string;
  body: string[];
  order: number;
  featured: boolean;
  coords: [number, number] | null;
  cover: MediaSrc;
  coverAlt: string;
  gallery: Array<{ src: MediaSrc; alt: string }>;
  beforeAfter?: {
    before: MediaSrc;
    after: MediaSrc;
    alt: string;
    demo: boolean;
  };
}

let cachedPromise: Promise<FrontProject[]> | null = null;

/**
 * Obtiene los proyectos publicados desde el back-office (CMS).
 * Si BACKOFFICE_URL no está configurado o el back-office no responde,
 * hace fallback automático a la colección local `src/content/projects/*.json`.
 */
export function getProjects(): Promise<FrontProject[]> {
  if (import.meta.env.DEV) {
    return loadProjects();
  }
  if (!cachedPromise) {
    cachedPromise = loadProjects();
  }
  return cachedPromise;
}

async function loadProjects(): Promise<FrontProject[]> {
  const cms = await fetchCmsProjects();
  if (cms && cms.length > 0) {
    const withCover = cms.filter((p) => p.cover?.url);
    if (withCover.length > 0) {
      return withCover
        .map((p) => ({
          id: p.slug,
          name: p.name,
          type: p.type,
          location: p.location,
          year: p.year,
          areaM2: p.areaM2,
          client: p.client,
          scope: p.scope,
          summary: p.summary,
          body: p.body,
          order: p.order,
          featured: p.featured,
          coords: p.coords,
          cover: p.cover!.url,
          coverAlt: p.coverAlt,
          gallery:
            p.gallery.length > 0
              ? p.gallery.map((g) => ({ src: g.url, alt: g.alt }))
              : [{ src: p.cover!.url, alt: p.coverAlt }],
          beforeAfter: p.beforeAfter
            ? {
                before: p.beforeAfter.before,
                after: p.beforeAfter.after,
                alt: p.beforeAfter.alt,
                demo: p.beforeAfter.demo,
              }
            : undefined,
        }))
        .sort((a, b) => a.order - b.order);
    }
  }

  const local = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  return local.map((p) => ({
    id: p.id,
    name: p.data.name,
    type: p.data.type,
    location: p.data.location,
    year: p.data.year,
    areaM2: p.data.areaM2,
    client: p.data.client,
    scope: p.data.scope,
    summary: p.data.summary,
    body: p.data.body,
    order: p.data.order,
    featured: p.data.featured,
    coords: p.data.coords,
    cover: p.data.cover,
    coverAlt: p.data.coverAlt,
    gallery: p.data.gallery,
    beforeAfter: p.data.beforeAfter,
  }));
}
