import type { Metadata } from 'next';
import { WorkIndex } from '@/components/pages';
import { readContent } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Work — Shady Essam' };

export default async function Page() {
  const content = await readContent();
  return <WorkIndex content={content} lang="en" />;
}
