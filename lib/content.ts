import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { getPool } from './db';

/* ------------------------------------------------------------------ types */

export type Bi = { en: string; ar: string };

export type WorkItem = {
  id: string;
  slug: string;
  sample?: boolean;
  title: Bi;
  tagline: Bi;
  year: string;
  role: Bi;
  stack: string[];
  summary: Bi;
  body: Bi;
  cover: string;
  gallery: string[];
  link: string;
};

export type ExperienceItem = {
  id: string;
  role: Bi;
  company: Bi;
  type: Bi;
  location: Bi;
  period: Bi;
  summary: Bi;
};

export type EducationItem = {
  id: string;
  school: Bi;
  degree: Bi;
  period: Bi;
  note: Bi;
};

export type Capability = {
  id: string;
  title: Bi;
  items: Bi;
  placeholder?: boolean;
};

export type Content = {
  version: number;
  updatedAt: string;
  profile: {
    name: Bi;
    displayName: Bi;
    headline: Bi;
    location: Bi;
    intro: Bi;
    about: Bi;
    email: string;
    phone: string;
    links: { linkedin: string; github: string; behance: string };
    photo: string;
    statusNote: Bi;
  };
  work: WorkItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  capabilities: Capability[];
  contact: { note: Bi; emailPlaceholder: Bi };
  seo: { title: Bi; description: Bi };
};

export type Message = { name: string; email: string; message: string; at: string };

/* ------------------------------------------------------------- seed data */

// Real facts come from Shady Essam's LinkedIn profile (read Dec 6, 2026).
// Anything the source does not contain is left empty and labelled as a
// placeholder in the UI and the admin panel. Sample work is flagged sample:true.

export const seedContent: Content = {
  version: 1,
  updatedAt: '2026-12-06T11:00:00.000Z',
  profile: {
    name: { en: 'Shady Essam', ar: 'شادي عصام' },
    displayName: { en: 'Shady Essam', ar: 'شادي عصام' },
    headline: { en: 'Mobile app developer', ar: 'مطوّر تطبيقات موبايل' },
    location: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
    intro: {
      en: 'I build mobile apps, and I came to them through selling, designing and editing. Shop floors, Photoshop and a cutting room are what I bring to a screen.',
      ar: 'ببني تطبيقات موبايل، ووصلت لها من خلال البيع والتصميم والمونتاج. خبرة في التعامل مع الناس، وفي فوتوشوب والمونتاج، هي اللي بجيبها معايا للشاشة.'
    },
    about: {
      en: 'I have worked in sales for about a year, in a pharmacy and a food shop. I also freelanced in graphic design with Photoshop and Illustrator, and freelanced in video montage. Today I work at an educational centre.',
      ar: 'اشتغلت في مجال المبيعات حوالي سنة، في صيدلية ومحل أكل. واشتغلت فريلانس في التصميم الجرافيكي بفوتوشوب وإليستريتور، وفريلانس في المونتاج. حاليًا بشتغل في مركز تعليمي.'
    },
    email: '',
    phone: '',
    links: { linkedin: 'https://www.linkedin.com/in/shady-essam-8a6130265', github: '', behance: '' },
    photo: '',
    statusNote: { en: 'Mobile app developer · Alexandria, Egypt', ar: 'مطوّر تطبيقات موبايل · الإسكندرية، مصر' }
  },
  work: [
    {
      id: 'sample-pocket-ledger',
      slug: 'pocket-ledger',
      sample: true,
      title: { en: 'Pocket Ledger', ar: 'بوكِت ليدجر' },
      tagline: {
        en: 'A daily spending app for shop owners who count in cash.',
        ar: 'تطبيق لمتابعة المصاريف اليومية لأصحاب المحلات اللي بيحسبوا كاش.'
      },
      year: '2026',
      role: { en: 'Mobile development, UI design', ar: 'تطوير الموبايل، تصميم الواجهة' },
      stack: ['Sample'],
      summary: {
        en: 'Sample project. Replace it with your own work from the admin panel.',
        ar: 'مشروع تجريبي. استبدله بشغلك من لوحة التحكم.'
      },
      body: {
        en: 'This is a sample entry so the page reads as a finished site. Delete it, or edit every field, from the admin panel at /admin.',
        ar: 'ده نموذج تجريبي بس عشان الصفحة تبان كاملة. امسحه أو عدّل كل خانة من لوحة التحكم على /admin.'
      },
      cover: '',
      gallery: [],
      link: ''
    },
    {
      id: 'sample-daily-habit',
      slug: 'daily-habit',
      sample: true,
      title: { en: 'Daily Habit', ar: 'ديلي هابِت' },
      tagline: { en: 'A quiet habit tracker with one screen and no accounts.', ar: 'متتبع عادات بسيط بشاشة واحدة ومن غير حسابات.' },
      year: '2026',
      role: { en: 'Mobile development', ar: 'تطوير الموبايل' },
      stack: ['Sample'],
      summary: {
        en: 'Sample project. Replace it with your own work from the admin panel.',
        ar: 'مشروع تجريبي. استبدله بشغلك من لوحة التحكم.'
      },
      body: {
        en: 'This is a sample entry so the page reads as a finished site. Delete it, or edit every field, from the admin panel at /admin.',
        ar: 'ده نموذج تجريبي بس عشان الصفحة تبان كاملة. امسحه أو عدّل كل خانة من لوحة التحكم على /admin.'
      },
      cover: '',
      gallery: [],
      link: ''
    },
    {
      id: 'sample-city-guide',
      slug: 'city-guide',
      sample: true,
      title: { en: 'City Guide', ar: 'سيتي جايد' },
      tagline: { en: 'An offline guide to the small shops of Alexandria.', ar: 'دليل أوفلاين للمحلات الصغيرة في الإسكندرية.' },
      year: '2026',
      role: { en: 'Mobile development, content design', ar: 'تطوير الموبايل، تصميم المحتوى' },
      stack: ['Sample'],
      summary: {
        en: 'Sample project. Replace it with your own work from the admin panel.',
        ar: 'مشروع تجريبي. استبدله بشغلك من لوحة التحكم.'
      },
      body: {
        en: 'This is a sample entry so the page reads as a finished site. Delete it, or edit every field, from the admin panel at /admin.',
        ar: 'ده نموذج تجريبي بس عشان الصفحة تبان كاملة. امسحه أو عدّل كل خانة من لوحة التحكم على /admin.'
      },
      cover: '',
      gallery: [],
      link: ''
    }
  ],
  experience: [
    {
      id: 'exp-elsaleh',
      role: { en: 'Assistant', ar: 'مساعد' },
      company: { en: 'Elsaleh Center', ar: 'مركز الصالح' },
      type: { en: 'Full-time', ar: 'دوام كامل' },
      location: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
      period: { en: 'May 2023 — Present', ar: 'مايو ٢٠٢٣ — الآن' },
      summary: { en: '', ar: '' }
    },
    {
      id: 'exp-askus',
      role: { en: 'Sales', ar: 'مبيعات' },
      company: { en: 'Ask Us', ar: 'اسألنا' },
      type: { en: 'Full-time', ar: 'دوام كامل' },
      location: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
      period: { en: 'Apr 2022 — Jun 2023', ar: 'أبريل ٢٠٢٢ — يونيو ٢٠٢٣' },
      summary: { en: '', ar: '' }
    }
  ],
  education: [
    {
      id: 'edu-alex',
      school: { en: 'Alexandria University', ar: 'جامعة الإسكندرية' },
      degree: { en: '', ar: '' },
      period: { en: '', ar: '' },
      note: {
        en: 'Add your faculty, degree and graduation year in the admin panel.',
        ar: 'أضف الكلية والدرجة وسنة التخرج من لوحة التحكم.'
      }
    }
  ],
  capabilities: [
    {
      id: 'cap-mobile',
      title: { en: 'Mobile apps', ar: 'تطبيقات الموبايل' },
      items: { en: 'Add the frameworks and tools you use', ar: 'أضف الأدوات والفريموركس اللي بتستخدمها' },
      placeholder: true
    },
    {
      id: 'cap-design',
      title: { en: 'Graphic design', ar: 'تصميم جرافيك' },
      items: { en: 'Photoshop · Illustrator', ar: 'فوتوشوب · إليستريتور' },
      placeholder: false
    },
    {
      id: 'cap-video',
      title: { en: 'Video montage', ar: 'مونتاج' },
      items: { en: 'Editing and montage, freelance', ar: 'مونتاج وتحرير فيديو، فريلانس' },
      placeholder: false
    },
    {
      id: 'cap-sales',
      title: { en: 'Sales & retail', ar: 'بيع وتجزئة' },
      items: { en: 'A year of selling, pharmacy and food shop floors', ar: 'سنة في البيع، صيدلية ومحل أكل' },
      placeholder: false
    }
  ],
  contact: {
    note: { en: 'Tell me what you want to build. I answer from Alexandria.', ar: 'قولي عايز تبني إيه، وبجاوب من الإسكندرية.' },
    emailPlaceholder: { en: 'Add your email in the admin panel', ar: 'أضف إيميلك من لوحة التحكم' }
  },
  seo: {
    title: { en: 'Shady Essam — Mobile app developer', ar: 'شادي عصام — مطوّر تطبيقات موبايل' },
    description: {
      en: 'Portfolio of Shady Essam, a mobile app developer in Alexandria, Egypt.',
      ar: 'بورتفوليو شادي عصام، مطوّر تطبيقات موبايل في الإسكندرية، مصر.'
    }
  }
};

/* --------------------------------------------------------------- storage */

/**
 * File-backed store.
 *
 * Deliberately a plain interface so the host decides where the bytes live:
 *   readContent / writeContent / readMessages / addMessage / saveMedia / readMedia
 *
 * Today: a JSON file plus a media folder under DATA_DIR, which works on any
 * Node host with a persistent disk (a VPS, Render, Railway, Fly).
 * On a serverless host with an ephemeral filesystem (Vercel), swap the six
 * functions below for a Postgres + object-storage implementation; nothing in
 * the pages or the API routes needs to change.
 */

/**
 * Postgres-backed store (Neon).
 *
 * Same six functions as before, so pages, API routes and the admin panel are
 * untouched:
 *   readContent / writeContent / readMessages / addMessage / saveMedia / readMedia
 *
 * Two tables, created on first boot:
 *   content(id text primary key, data jsonb, updated_at timestamptz)  -- row 'site', row 'messages'
 *   media  (id text primary key, mime text, bytes bytea)
 *
 * A single-user portfolio holds one content document, a few hundred contact
 * messages and a handful of images, so the bytes live in the same database as
 * the text and there is no object store to configure.
 *
 * Seeding: on first boot, if the 'site' row does not exist, it is inserted from
 * seed/content.json (the content.json the site was serving before the port).
 * Nothing is overwritten on later boots, so admin edits survive restarts.
 */

const CONTENT_ID = 'site';
const MESSAGES_ID = 'messages';
const MAX_MESSAGES = 300;

let schemaReady: Promise<void> | null = null;

function db() {
  return getPool();
}

function cloneSeed(): Content {
  return JSON.parse(JSON.stringify(seedContent)) as Content;
}

/** The content.json this site served before the port, kept in the repo. */
async function loadSeed(): Promise<Content> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'seed', 'content.json'), 'utf8');
    return { ...seedContent, ...(JSON.parse(raw) as Content) };
  } catch {
    return cloneSeed();
  }
}

async function createSchema(): Promise<void> {
  await db().query(
    `create table if not exists content (
       id text primary key,
       data jsonb not null,
       updated_at timestamptz not null default now()
     )`
  );
  await db().query(
    `create table if not exists media (
       id text primary key,
       mime text not null,
       bytes bytea not null
     )`
  );
  const seed = await loadSeed();
  await db().query(
    `insert into content (id, data, updated_at) values ($1, $2::jsonb, now())
     on conflict (id) do nothing`,
    [CONTENT_ID, JSON.stringify(seed)]
  );
  await db().query(
    `insert into content (id, data, updated_at) values ($1, '[]'::jsonb, now())
     on conflict (id) do nothing`,
    [MESSAGES_ID]
  );
}

function ready(): Promise<void> {
  if (!schemaReady) {
    schemaReady = createSchema().catch((err: Error) => {
      schemaReady = null; // retry on the next request instead of caching the failure
      throw err;
    });
  }
  return schemaReady;
}

export async function readContent(): Promise<Content> {
  try {
    await ready();
    const { rows } = await db().query<{ data: Content }>('select data from content where id = $1', [CONTENT_ID]);
    if (!rows.length) return cloneSeed();
    return { ...seedContent, ...rows[0].data };
  } catch (err) {
    // A database blip should not blank the site: serve the seed and log it.
    console.error('[content] readContent failed:', (err as Error).message);
    return cloneSeed();
  }
}

export async function writeContent(next: Content): Promise<Content> {
  await ready();
  const merged: Content = { ...seedContent, ...next, updatedAt: new Date().toISOString() };
  await db().query(
    `insert into content (id, data, updated_at) values ($1, $2::jsonb, now())
     on conflict (id) do update set data = excluded.data, updated_at = now()`,
    [CONTENT_ID, JSON.stringify(merged)]
  );
  return merged;
}

export async function readMessages(): Promise<Message[]> {
  try {
    await ready();
    const { rows } = await db().query<{ data: Message[] }>('select data from content where id = $1', [MESSAGES_ID]);
    return Array.isArray(rows[0]?.data) ? rows[0].data : [];
  } catch (err) {
    console.error('[content] readMessages failed:', (err as Error).message);
    return [];
  }
}

export async function addMessage(message: Message): Promise<void> {
  await ready();
  const client = await db().connect();
  try {
    await client.query('begin');
    const { rows } = await client.query<{ data: Message[] }>(
      'select data from content where id = $1 for update',
      [MESSAGES_ID]
    );
    const list = Array.isArray(rows[0]?.data) ? rows[0].data : [];
    list.unshift(message);
    await client.query('update content set data = $2::jsonb, updated_at = now() where id = $1', [
      MESSAGES_ID,
      JSON.stringify(list.slice(0, MAX_MESSAGES))
    ]);
    await client.query('commit');
  } catch (err) {
    await client.query('rollback').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

const EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif'
};

export function mediaExtension(type: string): string | null {
  return EXT[type] || null;
}

export async function saveMedia(buf: Buffer, type: string): Promise<string> {
  await ready();
  const ext = mediaExtension(type);
  if (!ext) throw new Error('unsupported_type');
  const id = `${crypto.createHash('sha256').update(buf).digest('hex').slice(0, 24)}.${ext}`;
  await db().query('insert into media (id, mime, bytes) values ($1, $2, $3) on conflict (id) do nothing', [
    id,
    type,
    buf
  ]);
  return `/media/${id}`;
}

export async function readMedia(name: string): Promise<{ buf: Buffer; type: string } | null> {
  if (!/^[a-f0-9]{24}\.(png|jpg|webp|gif|avif)$/.test(name)) return null;
  try {
    await ready();
    const { rows } = await db().query<{ mime: string; bytes: Buffer }>('select mime, bytes from media where id = $1', [
      name
    ]);
    if (!rows.length) return null;
    return { buf: rows[0].bytes, type: rows[0].mime };
  } catch (err) {
    console.error('[content] readMedia failed:', (err as Error).message);
    return null;
  }
}
