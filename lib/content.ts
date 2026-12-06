import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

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

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
const MEDIA_DIR = path.join(DATA_DIR, 'media');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

async function ensureDirs() {
  await fs.mkdir(MEDIA_DIR, { recursive: true });
}

export async function readContent(): Promise<Content> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Content;
    return { ...seedContent, ...parsed };
  } catch {
    return JSON.parse(JSON.stringify(seedContent)) as Content;
  }
}

export async function writeContent(next: Content): Promise<Content> {
  await ensureDirs();
  const merged: Content = { ...seedContent, ...next, updatedAt: new Date().toISOString() };
  const tmp = `${CONTENT_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(merged, null, 2), 'utf8');
  await fs.rename(tmp, CONTENT_FILE);
  return merged;
}

export async function readMessages(): Promise<Message[]> {
  try {
    return JSON.parse(await fs.readFile(MESSAGES_FILE, 'utf8')) as Message[];
  } catch {
    return [];
  }
}

export async function addMessage(message: Message): Promise<void> {
  await ensureDirs();
  const list = await readMessages();
  list.unshift(message);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(list.slice(0, 300), null, 2), 'utf8');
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
  await ensureDirs();
  const ext = mediaExtension(type);
  if (!ext) throw new Error('unsupported_type');
  const id = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 24);
  const file = path.join(MEDIA_DIR, `${id}.${ext}`);
  await fs.writeFile(file, buf);
  return `/media/${id}.${ext}`;
}

export async function readMedia(name: string): Promise<{ buf: Buffer; type: string } | null> {
  if (!/^[a-f0-9]{24}\.(png|jpg|webp|gif|avif)$/.test(name)) return null;
  try {
    const buf = await fs.readFile(path.join(MEDIA_DIR, name));
    const ext = name.split('.').pop() as string;
    const type = Object.entries(EXT).find(([, e]) => e === ext)?.[0] || 'application/octet-stream';
    return { buf, type };
  } catch {
    return null;
  }
}
