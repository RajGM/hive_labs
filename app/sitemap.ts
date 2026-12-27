import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/research', '/people', '/join'].map((path) => ({ url: SITE + path, changeFrequency: 'monthly', priority: path ? 0.7 : 1 }));
}
