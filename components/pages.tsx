import Link from 'next/link';
import type { Content, WorkItem } from '@/lib/content';
import { href, t, type Lang } from '@/lib/i18n';
import { CapsGrid, ContactBand, LedgerRow, PageHead, Phone, SectionHead, WorkCard } from './blocks';
import { ContactForm } from './ContactForm';
import { SiteShell } from './Shell';

function splitLastWord(text: string) {
  const match = text.trim().match(/^(.*?)(\S+)$/);
  if (!match) return [text, ''] as const;
  return [match[1], match[2]] as const;
}

export function Home({ content, lang }: { content: Content; lang: Lang }) {
  const headline = t(content.profile.headline, lang);
  const [lead, last] = splitLastWord(headline);
  const work = content.work.slice(0, 3);
  const spans = ['card--seven', 'card--five', 'card--five'];

  return (
    <SiteShell content={content} lang={lang} active="profile" path="/">
      <section className="hero">
        <div className="hero__inner">
          <div>
            <div className="hero__eyebrow mono">
              {t(content.profile.name, lang)} · {t(content.profile.location, lang)}
            </div>
            <h1>
              {lead}
              <em>{last}</em>
            </h1>
            <p className="hero__intro">{t(content.profile.intro, lang)}</p>
            <div className="hero__actions">
              <Link className="btn btn--solid" href={href('/work', lang)}>
                {lang === 'ar' ? 'شوف الشغل' : 'See the work'}
              </Link>
              <Link className="btn btn--ghost" href={href('/contact', lang)}>
                {lang === 'ar' ? 'كلّمني' : 'Get in touch'}
              </Link>
            </div>
          </div>
          <div className="hero__device">
            <div className="hero__badge">{lang === 'ar' ? 'شاشة نموذج' : 'Sample screen'}</div>
            <Phone
              title={lang === 'ar' ? 'النهاردة' : 'Today'}
              sub={lang === 'ar' ? 'تطبيق · نموذج' : 'App · sample'}
              rows={[
                [lang === 'ar' ? 'المهام' : 'Tasks', '04'],
                [lang === 'ar' ? 'الوقت' : 'Focus', '1h 20m'],
                [lang === 'ar' ? 'ملاحظات' : 'Notes', '12']
              ]}
              cta={lang === 'ar' ? 'افتح التطبيق' : 'Open app'}
              tilt
            />
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead
          index={`02 — ${lang === 'ar' ? 'أعمال مختارة' : 'Selected work'}`}
          title={lang === 'ar' ? 'الشغل' : 'Work'}
          aside={
            lang === 'ar'
              ? 'نماذج تجريبية لحد ما تضيف شغلك الحقيقي من لوحة التحكم.'
              : 'Sample entries until real work is added from the admin panel.'
          }
        />
        <div className="work-grid">
          {work.map((item: WorkItem, index: number) => (
            <WorkCard key={item.id} item={item} lang={lang} span={spans[index]} />
          ))}
          <div className="panel-fill reveal">
            <div className="mono">{lang === 'ar' ? 'دلوقتي' : 'Now'}</div>
            <div>
              <h3>
                {lang === 'ar'
                  ? 'مساعد في مركز الصالح، الإسكندرية.'
                  : 'Assistant at Elsaleh Center, Alexandria.'}
              </h3>
              <p style={{ marginTop: 12 }}>
                {lang === 'ar' ? 'وبابني تطبيقات موبايل جنب الشغل.' : 'Building mobile apps alongside it.'}
              </p>
            </div>
            <Link className="btn btn--solid" href={href('/about', lang)}>
              {lang === 'ar' ? 'اعرف أكتر' : 'More about me'}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead
          index={`03 — ${lang === 'ar' ? 'الخبرة' : 'Experience'}`}
          title={lang === 'ar' ? 'المسار' : 'The path'}
        />
        <div className="ledger">
          {content.experience.map((item) => (
            <LedgerRow key={item.id} item={item} lang={lang} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead
          index={`04 — ${lang === 'ar' ? 'الإمكانيات' : 'Capabilities'}`}
          title={lang === 'ar' ? 'اللي بجيبه' : 'What I bring'}
        />
        <CapsGrid capabilities={content.capabilities} lang={lang} />
      </section>

      <ContactBand content={content} lang={lang} />
    </SiteShell>
  );
}

export function WorkIndex({ content, lang }: { content: Content; lang: Lang }) {
  return (
    <SiteShell content={content} lang={lang} active="work" path="/work">
      <PageHead
        index="02"
        eyebrow={`02 — ${lang === 'ar' ? 'الأعمال' : 'Work'}`}
        title={lang === 'ar' ? 'شغل، بالترتيب.' : 'Work, in order.'}
        lede={
          lang === 'ar'
            ? 'كل مشروع له صفحة لوحده: الفكرة، الدور، والأدوات. النماذج الحالية تجريبية لحد ما تضيف شغلك.'
            : 'Every project has its own page: the idea, the role, the tools. The entries here are samples until real work is added.'
        }
      />
      <section className="section section--tight">
        <div className="list">
          {content.work.map((item, index) => (
            <Link className="list__item reveal" key={item.id} href={href(`/work/${item.slug}`, lang)}>
              <span className="list__num">{String(index + 1).padStart(2, '0')}</span>
              <span>
                <span className="list__title">{t(item.title, lang)}</span>
                <span className="list__tag" style={{ display: 'block' }}>
                  {t(item.tagline, lang)}
                </span>
              </span>
              <span className="list__meta">
                {item.sample ? (lang === 'ar' ? 'نموذج' : 'Sample') : t(item.role, lang)}
              </span>
              <span className="list__year">{item.year}</span>
            </Link>
          ))}
        </div>
      </section>
      <ContactBand content={content} lang={lang} />
    </SiteShell>
  );
}

export function WorkDetail({ content, lang, item }: { content: Content; lang: Lang; item: WorkItem }) {
  const paragraphs = t(item.body, lang)
    .split(/\n{2,}/)
    .filter(Boolean);

  return (
    <SiteShell content={content} lang={lang} active="work" path={`/work/${item.slug}`}>
      <PageHead
        index={item.year}
        eyebrow={
          <>
            <Link href={href('/work', lang)}>{lang === 'ar' ? 'الأعمال' : 'Work'}</Link>
            {` — ${item.sample ? (lang === 'ar' ? 'نموذج' : 'Sample') : t(item.role, lang)}`}
          </>
        }
        title={t(item.title, lang)}
        lede={t(item.tagline, lang)}
      />
      <section className="article">
        <div className="article__body">
          {t(item.summary, lang) ? (
            <p
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(19px,2vw,24px)',
                lineHeight: 1.4,
                marginBottom: 22
              }}
            >
              {t(item.summary, lang)}
            </p>
          ) : null}
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          {item.gallery.filter(Boolean).map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={t(item.title, lang)} style={{ border: '1px solid var(--line)', marginBottom: 14 }} />
          ))}
        </div>
        <aside className="article__side">
          <dl style={{ margin: 0 }}>
            <div className="meta">
              <dt>{lang === 'ar' ? 'السنة' : 'Year'}</dt>
              <dd>{item.year || '—'}</dd>
            </div>
            <div className="meta">
              <dt>{lang === 'ar' ? 'الدور' : 'Role'}</dt>
              <dd>{t(item.role, lang) || '—'}</dd>
            </div>
            <div className="meta">
              <dt>{lang === 'ar' ? 'الأدوات' : 'Stack'}</dt>
              <dd>{item.stack.join(' · ') || '—'}</dd>
            </div>
          </dl>
          {item.link ? (
            <a className="btn btn--dark" href={item.link} target="_blank" rel="noopener">
              {lang === 'ar' ? 'زيارة المشروع' : 'Visit project'}
            </a>
          ) : (
            <Link className="btn btn--outline" href={href('/contact', lang)}>
              {lang === 'ar' ? 'اطلب تفاصيل' : 'Ask about it'}
            </Link>
          )}
        </aside>
      </section>
      <ContactBand content={content} lang={lang} />
    </SiteShell>
  );
}

export function ExperiencePage({ content, lang }: { content: Content; lang: Lang }) {
  return (
    <SiteShell content={content} lang={lang} active="experience" path="/experience">
      <PageHead
        index="03"
        eyebrow={`03 — ${lang === 'ar' ? 'الخبرة' : 'Experience'}`}
        title={lang === 'ar' ? 'من البيع للشاشة.' : 'From the shop floor to the screen.'}
        lede={
          lang === 'ar'
            ? 'المسار زي ما هو على لينكدإن، من غير إضافات.'
            : 'The record as it stands on LinkedIn, with nothing added.'
        }
      />
      <section className="section section--tight">
        <div className="ledger">
          {content.experience.map((item) => (
            <LedgerRow key={item.id} item={item} lang={lang} />
          ))}
        </div>
      </section>
      <section className="section section--tight">
        <SectionHead
          index={lang === 'ar' ? 'التعليم' : 'Education'}
          title={lang === 'ar' ? 'الدراسة' : 'Study'}
        />
        <div className="ledger">
          {content.education.map((item) => (
            <div className="ledger__row reveal" key={item.id}>
              <div className="mono">{t(item.period, lang)}</div>
              <div>
                <div className="ledger__role">{t(item.school, lang)}</div>
                <div className="ledger__co">{t(item.degree, lang)}</div>
              </div>
              <div className="ledger__co">{t(item.note, lang)}</div>
              <div className="ledger__where" />
            </div>
          ))}
        </div>
      </section>
      <ContactBand content={content} lang={lang} />
    </SiteShell>
  );
}

export function AboutPage({ content, lang }: { content: Content; lang: Lang }) {
  const paragraphs = t(content.profile.about, lang)
    .split(/\n{2,}/)
    .filter(Boolean);

  return (
    <SiteShell content={content} lang={lang} active="about" path="/about">
      <PageHead
        index="04"
        eyebrow={`04 — ${lang === 'ar' ? 'عني' : 'About'}`}
        title={lang === 'ar' ? 'شادي عصام.' : 'Shady Essam.'}
        lede={`${t(content.profile.headline, lang)} · ${t(content.profile.location, lang)}`}
      />
      <section className="split">
        <div className="prose">
          {paragraphs.map((paragraph, index) => (
            <p className={index === 0 ? 'lead' : undefined} key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}
        </div>
        <aside>
          <div className="mono" style={{ marginBottom: 14 }}>
            {lang === 'ar' ? 'الإمكانيات' : 'Capabilities'}
          </div>
          <CapsGrid capabilities={content.capabilities} lang={lang} />
        </aside>
      </section>
      <ContactBand content={content} lang={lang} />
    </SiteShell>
  );
}

export function ContactPage({ content, lang }: { content: Content; lang: Lang }) {
  return (
    <SiteShell content={content} lang={lang} active="contact" path="/contact">
      <PageHead
        index="05"
        eyebrow={`05 — ${lang === 'ar' ? 'تواصل' : 'Contact'}`}
        title={lang === 'ar' ? 'ابعت رسالة.' : 'Send a message.'}
        lede={t(content.contact.note, lang)}
      />
      <section className="split">
        <ContactForm lang={lang} />
        <aside>
          <div className="meta">
            <dt>{lang === 'ar' ? 'الإيميل' : 'Email'}</dt>
            <dd>
              {content.profile.email ? (
                <a href={`mailto:${content.profile.email}`}>{content.profile.email}</a>
              ) : (
                t(content.contact.emailPlaceholder, lang)
              )}
            </dd>
          </div>
          <div className="meta">
            <dt>{lang === 'ar' ? 'المكان' : 'Location'}</dt>
            <dd>{t(content.profile.location, lang)}</dd>
          </div>
          {content.profile.links.linkedin ? (
            <div className="meta">
              <dt>LinkedIn</dt>
              <dd>
                <a href={content.profile.links.linkedin} target="_blank" rel="noopener">
                  {t(content.profile.name, lang)}
                </a>
              </dd>
            </div>
          ) : null}
        </aside>
      </section>
    </SiteShell>
  );
}

export function NotFoundPage({ content, lang }: { content: Content; lang: Lang }) {
  return (
    <SiteShell content={content} lang={lang} active="profile" path="/">
      <PageHead
        index="404"
        eyebrow="404"
        title={lang === 'ar' ? 'الصفحة مش موجودة.' : 'This page is not here.'}
        lede={lang === 'ar' ? 'يمكن اللينك قديم. جرّب من الأول.' : 'The link may be old. Start again from the top.'}
      />
      <section className="section section--tight">
        <Link className="btn btn--dark" href={href('/', lang)}>
          {lang === 'ar' ? 'الرئيسية' : 'Back home'}
        </Link>
      </section>
    </SiteShell>
  );
}
