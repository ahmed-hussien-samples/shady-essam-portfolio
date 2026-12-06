'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NAV, href, switchHref, t, type Lang, type NavKey } from '@/lib/i18n';
import type { Content } from '@/lib/content';

/* Theme: the inline script in <head> sets data-theme before paint, so the
   toggle only has to flip it and remember the choice. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const current = (document.documentElement.dataset.theme as 'light' | 'dark') || 'light';
    setTheme(current);
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('se-theme', next);
    } catch {
      /* private mode */
    }
    setTheme(next);
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label="Switch theme">
      {theme === 'dark' ? '☀' : '☾'}
    </button>
  );
}

export function Rail({ content, lang, active, path }: { content: Content; lang: Lang; active: NavKey; path: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <aside className="rail">
        <Link className="rail__mark" href={href('/', lang)} aria-label={t(content.profile.name, lang)}>
          SH
        </Link>
        <nav className="rail__nav" aria-label="Sections">
          {NAV.map((item) => (
            <Link
              key={item.key}
              className="rail__link"
              href={href(item.path, lang)}
              aria-current={active === item.key ? 'page' : undefined}
            >
              <span>{item.n}</span>
              <i />
            </Link>
          ))}
        </nav>
        <div className="rail__word">{lang === 'ar' ? 'بورتفوليو · ٢٠٢٦' : 'Portfolio · 2026'}</div>
        <div className="rail__tools">
          <ThemeToggle />
          <Link className="rail__lang" href={switchHref(path, lang)} hrefLang={lang === 'ar' ? 'en' : 'ar'}>
            {lang === 'ar' ? 'EN' : 'ع'}
          </Link>
          <button
            className="rail__menu-btn"
            type="button"
            aria-expanded={open}
            aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
            onClick={() => setOpen(true)}
          >
            {lang === 'ar' ? 'القائمة' : 'Menu'}
          </button>
        </div>
      </aside>

      <div className={`menu${open ? ' is-open' : ''}`}>
        <button className="menu__close" type="button" onClick={() => setOpen(false)}>
          {lang === 'ar' ? 'إغلاق' : 'Close'}
        </button>
        <nav aria-label="Menu">
          {NAV.map((item) => (
            <Link key={item.key} href={href(item.path, lang)} onClick={() => setOpen(false)}>
              <span>{item.n}</span>
              {t(item.label, lang)}
            </Link>
          ))}
        </nav>
        <div className="mono">{t(content.profile.location, lang)}</div>
      </div>
    </>
  );
}

/* Curtain loader: once per session, lifted after the first paint. */
export function Loader() {
  const [state, setState] = useState<'idle' | 'leaving' | 'gone'>('idle');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('se-loaded');
    if (reduce || seen) {
      setState('gone');
      return;
    }
    sessionStorage.setItem('se-loaded', '1');
    const t1 = window.setTimeout(() => setState('leaving'), 900);
    const t2 = window.setTimeout(() => setState('gone'), 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (state === 'gone') return null;
  return (
    <div className={`loader${state === 'leaving' ? ' is-done' : ''}`}>
      <div>
        <div className="loader__mark">SH</div>
        <div className="loader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}

/* Reveal on scroll for every .reveal element on the page. */
export function RevealRoot() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return null;
}
