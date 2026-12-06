import type { Metadata } from 'next';
import { ExperiencePage } from '@/components/pages';
import { readContent } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Experience — Shady Essam' };

export default async function Page() {
  const content = await readContent();
  return <ExperiencePage content={content} lang="en" />;
}
