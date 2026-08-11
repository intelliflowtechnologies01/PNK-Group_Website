import type { MetadataRoute } from 'next';
import { company } from '@/content/company';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/services', '/projects', '/process', '/about', '/contact'];

  return routes.map((route) => ({
    url: `${company.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));
}
