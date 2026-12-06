import { Home } from '@/components/pages';
import { readContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const content = await readContent();
  return <Home content={content} lang="en" />;
}
