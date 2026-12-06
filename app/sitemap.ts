import type { MetadataRoute } from 'next';
import { readContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const content = await readContent();
  const paths = ['', '/work', '/experience', '/about', '/contact', ...content.work.map((w) => `/work/${w.slug}`)];
  return paths.flatMap((path) => [
    { url: `${base}${path || '/'}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : 0.7 },
    { url: `${base}/ar${path}`, changeFrequency: 'monthly' as const, priority: 0.6 }
  ]);
}
