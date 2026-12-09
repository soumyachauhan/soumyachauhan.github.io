import type { MetadataRoute } from 'next';
import { projects, site } from '@/content/site';
import { getPostSlugs } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/writing/',
    ...projects.map((p) => `/projects/${p.slug}/`),
    ...getPostSlugs().map((s) => `/writing/${s}/`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
