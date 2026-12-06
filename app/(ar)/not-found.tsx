import { NotFoundPage } from '@/components/pages';
import { readContent } from '@/lib/content';

export default async function NotFound() {
  const content = await readContent();
  return <NotFoundPage content={content} lang="ar" />;
}
