# Go Live (Free) — Vercel + Supabase

## Step 1 — Fix Supabase (you pasted the filename by mistake)

In Supabase → **SQL Editor**, delete `supabase/schema.sql` and paste **this SQL**:

```sql
create table if not exists rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  guests integer not null default 1,
  status text not null check (status in ('Yes', 'No')),
  timestamp timestamptz not null default now()
);

create index if not exists rsvps_timestamp_idx on rsvps (timestamp desc);
create index if not exists rsvps_status_idx on rsvps (status);

alter table rsvps enable row level security;
```

Click **Run**. You should see “Success”.

---

## Step 2 — Get Supabase keys

1. Supabase → **Project Settings** (gear icon) → **API**
2. Copy:
   - **Project URL** → `https://oicrjjzsahwpmhkyjitj.supabase.co` (yours may differ)
   - **service_role** key (secret — never put in frontend code)

---

## Step 3 — Push code to GitHub

In terminal:

```bash
cd "/Users/meghpatel/wedding "
git init
git add .
git commit -m "Wedding invitation site ready for deploy"
```

Create a new repo on GitHub (github.com → New repository → name: `wedding`), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/wedding.git
git branch -M main
git push -u origin main
```

---

## Step 4 — Deploy on Vercel (free)

1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. **Add New Project** → import your `wedding` repo
3. Framework: **Next.js** (auto-detected)
4. Add **Environment Variables**:

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR-PROJECT.vercel.app` (update after first deploy) |
| `ADMIN_PASSWORD` | Your secret admin password |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service_role key |

5. Click **Deploy**

---

## Step 5 — After deploy

1. Copy your live URL (e.g. `https://wedding-xxx.vercel.app`)
2. Vercel → Project → **Settings** → **Environment Variables**
3. Update `NEXT_PUBLIC_SITE_URL` to your real URL → **Redeploy**

---

## Live URLs

| Page | URL |
|------|-----|
| Wedding site | `https://YOUR-PROJECT.vercel.app` |
| Admin RSVP dashboard | `https://YOUR-PROJECT.vercel.app/admin` |
| Download invitation | `https://YOUR-PROJECT.vercel.app/invitation` |

---

## Free tier limits

- **Vercel**: Free hobby plan — enough for a wedding site
- **Supabase**: Free tier — 500MB database, plenty for RSVPs

---

## Troubleshooting

**RSVP not saving on live site?**
- Check Supabase env vars in Vercel
- Confirm `rsvps` table exists (Step 1)

**Admin not working?**
- Set `ADMIN_PASSWORD` in Vercel env vars and redeploy

**Music/PDF missing?**
- Ensure `public/music/wedding.mp3` and `public/wedding-invitation.pdf` are committed to git
