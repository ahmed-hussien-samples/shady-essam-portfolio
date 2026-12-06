import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages';
import { readContent } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Contact — Shady Essam' };

export default async function Page() {
  const content = await readContent();
  return <ContactPage content={content} lang="en" />;
}
