import { notFound } from 'next/navigation';
import { WorkDetail } from '@/components/pages';
import { readContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await readContent();
  const item = content.work.find((w) => w.slug === slug);
  if (!item) notFound();
  return <WorkDetail content={content} lang="ar" item={item} />;
}
