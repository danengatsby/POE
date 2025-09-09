# Poem Showcase (Supabase + Next.js)

Showcase poems (text + image + video) with auth, tags, likes & comments.

## Stack
- Next.js 14 (App Router, TypeScript, Tailwind)
- Supabase (Auth, Postgres, Storage, RLS)

## Quick Start

1. **Create Supabase project** and set up Auth (Email OTP enabled).
2. **Run SQL**: in Supabase SQL editor, run `supabase/001_schema.sql`.
3. **Create Storage buckets**: The SQL creates `images` and `videos` as public buckets.
4. **Configure env**: copy `.env.example` to `.env.local` and fill:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=...your supabase url...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...your anon key...
   ```
5. **Install & dev**:
   ```bash
   npm i
   npm run dev
   ```
6. Open `http://localhost:3000`.

### Deploy

- **Vercel**: set the same env vars on Vercel -> Deploy.
- **Netlify**: set `NEXT_PUBLIC_*` env vars, build command `npm run build`, publish `/.next`.
- **Render**: use a Node web service, `npm run build` then `npm start` with env vars set.

### Notes

- Login uses **magic link** (OTP by email).
- Images and videos are uploaded to Supabase **Storage** and shown via **public URLs**.
- RLS policies allow public reading of public poems; authors can edit/delete their own.
- Search uses the `search_poems(text)` RPC scanning title/body/tags.
- Extend UI as needed (edit/delete poems, user profiles, etc.).


> Also run `supabase/002_triggers.sql` after the schema to auto-fill `user_id`/`author_id` from `auth.uid()`.


## Temă: culori & fonturi EXACTE
- Editează `app/theme.css`:
  1. Înlocuiește `@import` cu URL-ul Google Fonts (sau elimină și include local).
  2. Setează variabilele CSS `--color-*` cu valorile HEX exacte.
  3. Setează `--font-heading` și `--font-body` cu familiile exacte.
- `theme.css` afectează butoane, carduri, text, inputuri și linkuri.
