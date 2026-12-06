# Shady Essam — portfolio

Next.js 15 (App Router, TypeScript, React 19). Content is edited in the built-in admin panel at `/admin`.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Environment

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD_HASH` | Admin password, hashed. Format `pbkdf2$iterations$saltHex$hashHex`. |
| `SESSION_SECRET` | Random string used to sign the admin session cookie. |
| `DATABASE_URL` | Neon Postgres connection string (the pooled one). |

Generate a hash (Node 18+):

```bash
node -e "const c=require('crypto');const p=process.argv[1];const s=c.randomBytes(16).toString('hex');const h=c.pbkdf2Sync(p,Buffer.from(s,'hex'),210000,32,'sha256').toString('hex');console.log('pbkdf2\$210000\$'+s+'\$'+h)" 'your-password'
```

Generate a session secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

Without `ADMIN_PASSWORD_HASH` the app accepts the development password `shady-preview`. Never deploy without the hash set.

## Storage

Content lives in Postgres, behind the six functions in `lib/content.ts`
(`readContent`, `writeContent`, `readMessages`, `addMessage`, `saveMedia`, `readMedia`).
Nothing in the pages, the API routes or the admin panel knows where the bytes are.

Two tables, created on first boot if they do not exist:

| Table | Columns | Rows |
| --- | --- | --- |
| `content` | `id text primary key, data jsonb, updated_at timestamptz` | `site` (the content document), `messages` (the contact inbox, newest first, capped at 300) |
| `media` | `id text primary key, mime text, bytes bytea` | one row per uploaded image, served by `/media/<id>` |

On first boot, if the `site` row is missing it is seeded from `seed/content.json`
(the `content.json` the file-backed version was serving). Later boots never
overwrite it, so admin edits, contact messages and uploads survive restarts and
redeploys on hosts with an ephemeral filesystem.

## Content

The seeded content comes from the owner's public LinkedIn profile. Anything that was not
on that profile is marked in the panel and on the site ("Sample", "Needs your input")
rather than invented. Replace it in `/admin`.
