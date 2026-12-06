import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Capability, Content, ExperienceItem, WorkItem } from '@/lib/content';
import { href, t, type Lang } from '@/lib/i18n';

export function Topbar({ content, lang }: { content: Content; lang: Lang }) {
  return (
    <div className="topbar">
      <div className="topbar__meta">
        <span className="topbar__dot" />
        <span className="mono">{t(content.profile.location, lang)}</span>
      </div>
      <div className="topbar__right">
        <span className="mono">{t(content.profile.headline, lang)}</span>
        <Link className="topbar__cta" href={href('/contact', lang)}>
          {lang === 'ar' ? 'تواصل' : 'Get in touch'}
        </Link>
      </div>
    </div>
  );
}

export function Footer({ content, lang }: { content: Content; lang: Lang }) {
  const { linkedin, github, behance } = content.profile.links;
  return (
    <footer className="foot">
      <span className="mono">
        © {new Date().getFullYear()} {t(content.profile.name, lang)}
      </span>
      <div className="foot__links">
        {content.profile.email ? <a href={`mailto:${content.profile.email}`}>{content.profile.email}</a> : null}
        {linkedin ? (
          <a href={linkedin} rel="me noopener" target="_blank">
            LinkedIn
          </a>
        ) : null}
        {github ? (
          <a href={github} rel="me noopener" target="_blank">
            GitHub
          </a>
        ) : null}
        {behance ? (
          <a href={behance} rel="me noopener" target="_blank">
            Behance
          </a>
        ) : null}
      </div>
    </footer>
  );
}

export function Phone({
  sub,
  title,
  rows,
  cta,
  tilt
}: {
  sub?: string;
  title: string;
  rows?: [string, string][];
  cta?: string;
  tilt?: boolean;
}) {
  return (
    <div className={`phone${tilt ? ' phone--tilt' : ''}`}>
      <div className="phone__screen">
        {sub ? <div className="phone__sub">{sub}</div> : null}
        <div className="phone__title">{title}</div>
        <div className="phone__bar phone__bar--70" />
        <div className="phone__bar phone__bar--45" />
        {(rows || []).map(([left, right]) => (
          <div className="phone__row" key={left}>
            <b>{left}</b>
            <span>{right}</span>
          </div>
        ))}
        {cta ? <div className="phone__cta">{cta}</div> : null}
      </div>
    </div>
  );
}

export function SectionHead({ index, title, aside }: { index: string; title: string; aside?: string }) {
  return (
    <div className="section__head reveal">
      <div>
        <div className="mono">{index}</div>
        <h2>{title}</h2>
      </div>
      {aside ? <p className="section__aside">{aside}</p> : null}
    </div>
  );
}

export function WorkCard({ item, lang, span }: { item: WorkItem; lang: Lang; span?: string }) {
  const visual = item.cover ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.cover} alt={t(item.title, lang)} />
  ) : (
    <Phone title={t(item.title, lang)} rows={[['UI', '01'], ['Build', '02']]} cta={item.year} />
  );

  return (
    <Link className={`card${span ? ` ${span}` : ''} reveal`} href={href(`/work/${item.slug}`, lang)}>
      <div className="card__visual">
        {item.sample ? <span className="card__flag">{lang === 'ar' ? 'نموذج' : 'Sample'}</span> : null}
        {visual}
      </div>
      <div className="card__body">
        <div className="card__title">{t(item.title, lang)}</div>
        <p className="card__tag">{t(item.tagline, lang)}</p>
      </div>
      <div className="card__foot">
        <span className="card__year">{item.year}</span>
        <span className="card__arrow">{lang === 'ar' ? 'التفاصيل ←' : 'View →'}</span>
      </div>
    </Link>
  );
}

export function LedgerRow({ item, lang }: { item: ExperienceItem; lang: Lang }) {
  return (
    <div className="ledger__row reveal">
      <div className="mono">{t(item.period, lang)}</div>
      <div>
        <div className="ledger__role">{t(item.role, lang)}</div>
        <div className="ledger__co">
          {t(item.company, lang)}
          {item.type ? ` · ${t(item.type, lang)}` : ''}
        </div>
      </div>
      <div className="ledger__co">{t(item.summary, lang)}</div>
      <div className="ledger__where">{t(item.location, lang)}</div>
    </div>
  );
}

export function CapsGrid({ capabilities, lang }: { capabilities: Capability[]; lang: Lang }) {
  return (
    <div className="caps reveal">
      {capabilities.map((cap) => (
        <div className="cap" key={cap.id}>
          <div className="cap__title">{t(cap.title, lang)}</div>
          <p className="cap__items">{t(cap.items, lang)}</p>
          {cap.placeholder ? (
            <div className="cap__flag">{lang === 'ar' ? 'تحتاج إضافة' : 'Needs your input'}</div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function ContactBand({ content, lang }: { content: Content; lang: Lang }) {
  const email = content.profile.email ? (
    <a className="btn btn--solid" href={`mailto:${content.profile.email}`}>
      {content.profile.email}
    </a>
  ) : (
    <span className="mono">{t(content.contact.emailPlaceholder, lang)}</span>
  );

  return (
    <section className="band">
      <div className="band__grid">
        <div className="reveal">
          <div className="mono" style={{ marginBottom: 18 }}>
            05 — {lang === 'ar' ? 'تواصل' : 'Contact'}
          </div>
          <h2>
            {lang === 'ar' ? (
              <>
                خلّينا نبني <em>حاجة</em>.
              </>
            ) : (
              <>
                Let’s build <em>something</em>.
              </>
            )}
          </h2>
          <p className="band__note">{t(content.contact.note, lang)}</p>
        </div>
        <div className="band__side reveal">
          {email}
          <Link className="btn btn--ghost" href={href('/contact', lang)}>
            {lang === 'ar' ? 'نموذج التواصل' : 'Contact form'}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PageHead({
  index,
  eyebrow,
  title,
  lede,
  children
}: {
  index: string;
  eyebrow: ReactNode;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="page-head__index">{index}</div>
      <div className="mono" style={{ marginBottom: 16 }}>
        {eyebrow}
      </div>
      <h1>{title}</h1>
      {lede ? <p className="page-head__lede">{lede}</p> : null}
      {children}
    </header>
  );
}
