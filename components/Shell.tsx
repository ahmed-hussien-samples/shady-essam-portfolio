import type { ReactNode } from 'react';
import type { Content } from '@/lib/content';
import type { Lang, NavKey } from '@/lib/i18n';
import { Rail, Loader, RevealRoot } from './Chrome';
import { Footer, Topbar } from './blocks';

export function SiteShell({
  content,
  lang,
  active,
  path,
  children
}: {
  content: Content;
  lang: Lang;
  active: NavKey;
  path: string;
  children: ReactNode;
}) {
  return (
    <>
      <Loader />
      <Rail content={content} lang={lang} active={active} path={path} />
      <div className="shell">
        <Topbar content={content} lang={lang} />
        <main>{children}</main>
        <Footer content={content} lang={lang} />
      </div>
      <RevealRoot />
    </>
  );
}
