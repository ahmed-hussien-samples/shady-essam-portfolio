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
| `DATA_DIR` | Where `content.json`, `messages.json` and `media/` live. Defaults to `./data`. |

Generate a hash (Node 18+):

```bash
node -e "const c=require('crypto');const p=process.argv[1];const s=c.randomBytes(16).toString('hex');const h=c.pbkdf2Sync(p,Buffer.from(s,'hex'),210000,32,'sha256').toString('hex');console.log('pbkdf2\$210000\$'+s+'\$'+h)" 'your-password'
```

Generate a session secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

Without `ADMIN_PASSWORD_HASH` the app accepts the development password `shady-preview`. Never deploy without the hash set.

## Storage

Content lives in files under `DATA_DIR`, behind the six functions in `lib/content.ts`
(`readContent`, `writeContent`, `readMessages`, `addMessage`, `saveMedia`, `readMedia`).
This needs a host with a **persistent disk** (VPS, Docker, Render, Railway, Fly).
On a serverless host such as Vercel the filesystem is ephemeral, so those six functions
must be reimplemented over Postgres plus object storage. Nothing in the pages or the API
routes changes if they are.

## Content

The seeded content comes from the owner's public LinkedIn profile. Anything that was not
on that profile is marked in the panel and on the site ("Sample", "Needs your input")
rather than invented. Replace it in `/admin`.
