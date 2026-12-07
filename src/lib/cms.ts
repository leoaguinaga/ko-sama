/**
 * Cliente para consumir el CMS del back-office en build de Astro.
 * Si BACKOFFICE_URL no está configurado o el servicio no responde,
 * devuelve null para que la landing haga fallback a los datos locales.
 */

export interface CmsProject {
  id: string;
  slug: string;
  name: string;
  type: 'Vivienda' | 'Casa de campo y playa' | 'Edificio' | 'Interiores' | 'Otro';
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
  cover: { url: string; width: number | null; height: number | null; alt: string } | null;
  coverAlt: string;
  gallery: Array<{ url: string; width: number | null; height: number | null; alt: string; caption?: string }>;
  beforeAfter?: { before: string; after: string; alt: string; demo: boolean };
  seoTitle?: string;
  seoDesc?: string;
}

export interface CmsSettings {
  site: {
    name: string;
    tagline: string;
    founded: number;
    city: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    hours: string;
    instagram: string | null;
  };
  stats: Array<{ label: string; value: string }>;
  places: string[];
  clients: Array<{ group: string; names: string[] }>;
  process: Array<{ lead: string; text: string }>;
  founder: {
    name: string;
    firstName: string;
    title: string;
    portraitUrl: string | null;
    portraitAlt: string;
    bio: string[];
  };
  heroImages: Array<{ key: string; url: string; alt: string; width?: number | null; height?: number | null }>;
  legal: {
    businessName: string | null;
    ruc: string | null;
    fiscalAddress: string | null;
    privacyEmail: string;
    retentionMonths: number;
    privacyUpdated: string;
  };
}

function getCmsConfig() {
  const baseUrl = import.meta.env.BACKOFFICE_URL?.trim().replace(/\/+$/, '');
  if (!baseUrl) return null;
  const token = import.meta.env.PUBLIC_API_TOKEN?.trim();
  const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
  return { baseUrl, headers };
}

export async function fetchCmsProjects(): Promise<CmsProject[] | null> {
  const cfg = getCmsConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.baseUrl}/api/public/projects`, { headers: cfg.headers });
    if (!res.ok) return null;
    const data = (await res.json()) as { projects?: CmsProject[] };
    return Array.isArray(data.projects) ? data.projects : null;
  } catch (err) {
    console.warn('[cms] No se pudo leer /api/public/projects; usando fallback local:', err);
    return null;
  }
}

export async function fetchCmsSettings(): Promise<CmsSettings | null> {
  const cfg = getCmsConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.baseUrl}/api/public/settings`, { headers: cfg.headers });
    if (!res.ok) return null;
    return (await res.json()) as CmsSettings;
  } catch (err) {
    console.warn('[cms] No se pudo leer /api/public/settings; usando fallback local:', err);
    return null;
  }
}
