import type { Bi } from './content';

export type Lang = 'en' | 'ar';

export function isLang(value: string): value is Lang {
  return value === 'en' || value === 'ar';
}

export function t(value: Bi | string | undefined | null, lang: Lang): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return (lang === 'ar' ? value.ar || value.en : value.en || value.ar) || '';
}

export const NAV = [
  { n: '01', path: '/', key: 'profile', label: { en: 'Profile', ar: 'الرئيسية' } },
  { n: '02', path: '/work', key: 'work', label: { en: 'Work', ar: 'الأعمال' } },
  { n: '03', path: '/experience', key: 'experience', label: { en: 'Experience', ar: 'الخبرة' } },
  { n: '04', path: '/about', key: 'about', label: { en: 'About', ar: 'عني' } },
  { n: '05', path: '/contact', key: 'contact', label: { en: 'Contact', ar: 'تواصل' } }
] as const;

export type NavKey = (typeof NAV)[number]['key'];

/** English lives at the root, Arabic under /ar. */
export function href(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : path;
  return lang === 'ar' ? `/ar${clean}` : clean || '/';
}

export function otherLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}

/** The same page in the other language, for the rail's language pill. */
export function switchHref(path: string, lang: Lang): string {
  return href(path, otherLang(lang));
}
