# WealthPower – Swiss Wealth Management Platform

Next.js 15 (App Router) · React 19 · Tailwind v4 · shadcn/ui · Supabase (Auth + Postgres with RLS) · Vercel.

## Modes
- **Demo mode** (no env vars): built-in demo accounts (`john.doe@example.com`, `sarah.advisor@wealthfirm.com`, `admin@wealthfirm.com`, password `password123`). Mock data only.
- **Supabase mode** (`NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` set): real authentication, server-side route protection in `middleware.ts`, roles from `public.profiles`. Demo accounts are hidden.

`GET /api/health` returns the active mode and the Vercel region.

## Swiss data residency setup
1. **Supabase**: create the project in region **Central EU (Zurich) – `eu-central-2`**. The database, auth and storage then live in Switzerland.
2. Run `supabase/migrations/20261211000000_init.sql` (SQL editor or `supabase db push`). Run all files in supabase/migrations in order.. Every table has Row Level Security: clients → own data, advisors → their clients (`profiles.advisor_id`), admins → all.
3. Promote staff: `update public.profiles set role = 'advisor' where email = '...';`
4. In Supabase Auth settings set the Site URL to the Vercel production URL and enable MFA / leaked-password protection.
5. **Vercel**: env vars from `.env.example`. Functions run in `fra1` (Frankfurt, closest Vercel region – Vercel has no Swiss region). Static assets are served from Vercel's global edge.

> For strict "data never leaves Switzerland" (FINMA circular 2018/3 outsourcing, banking secrecy), run the Next.js app itself on a Swiss host (Infomaniak Public Cloud, Exoscale Zurich/Geneva, Swisscom, Nine.ch) using `next build && next start` or a Docker image, and keep Supabase in Zurich or self-host it there.

## Development
```bash
npm install
npm run dev
```

## Compliance notes (not legal advice)
- nLPD/FADP: keep a processing register, a DPA with each sub-processor (Supabase, Vercel), and disclose any cross-border transfer in the privacy policy.
- FIDLEG/LSFin: the suitability questionnaire (`questionnaire_responses`) and `audit_log` tables are the base for documenting advice.
- Mock trading/custodian APIs in `lib/api.ts` are placeholders; no real orders are sent.
