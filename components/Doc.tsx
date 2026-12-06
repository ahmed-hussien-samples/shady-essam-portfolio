import type { ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';

const THEME_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search).get('theme');var s=localStorage.getItem('se-theme');document.documentElement.dataset.theme=(q==='dark'||q==='light')?q:((s==='dark'||s==='light')?s:'light');}catch(e){document.documentElement.dataset.theme='light';}})();`;

export function Doc({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
