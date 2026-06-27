# Deployment Guide — Saanjh

This walks you from the code on your laptop to a live URL on Vercel, with the
GitHub repo as the link you submit. Total time: ~20 minutes. No payment details
needed anywhere — all three services have free tiers.

You will do four things, in order:

1. Create the Supabase project (database + auth)
2. Push the code to GitHub
3. Deploy to Vercel and add the two environment variables
4. Run the database schema and test the live site

---

## 1. Supabase — database and auth

1. Go to https://supabase.com and sign in (use "Continue with GitHub").
2. Click **New project**.
   - **Name:** `saanjh`
   - **Database password:** generate one and save it somewhere (you won't need
     it for this project, but Supabase requires it).
   - **Region:** pick the one closest to you (e.g. *Mumbai / South Asia*).
   - Click **Create new project** and wait ~2 minutes for it to provision.
3. Once ready, open **Project Settings** (gear icon) → **API**. Keep this tab
   open — you need two values from here:
   - **Project URL** (looks like `https://abcdxyz.supabase.co`)
   - **anon public** key (a long string under "Project API keys")

   > Use the **anon** key, never the `service_role` key. The anon key is safe to
   > expose in the browser; Row Level Security protects your data.

4. Create the tables. In the left sidebar open **SQL Editor** → **New query**,
   then paste the **entire contents of `supabase/schema.sql`** and click **Run**.
   You should see "Success. No rows returned." This creates the tables, security
   policies, and the 12 seed products.

5. Turn off email confirmation (so sign-up logs the user in immediately — handy
   for a demo and for your grader). Go to **Authentication** → **Sign In / Up** →
   **Email** provider, and turn **Confirm email** OFF. Save.

   > If you leave it ON instead, users must click a link in their inbox before
   > they can sign in. The app supports that too (`app/auth/callback`), but OFF
   > is simpler for an assignment.

---

## 2. GitHub — push the code

If you already use Git, just create a new repo and push this folder. Otherwise:

1. Go to https://github.com and click **New repository**.
   - **Name:** `saanjh` (or anything)
   - Set it **Public** (so the grader can open the link). Don't add a README —
     this project already has one.
   - Click **Create repository**.
2. On your computer, open a terminal **inside the project folder** (the folder
   that contains `package.json`) and run:

   ```bash
   git init
   git add .
   git commit -m "Saanjh storefront"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/saanjh.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME/saanjh.git` with the URL GitHub shows you.

   > `.env.local` and `node_modules` are already in `.gitignore`, so your keys
   > are never pushed and the upload stays small.

This GitHub repository URL is the link that goes in your submission.

---

## 3. Vercel — deploy

1. Go to https://vercel.com and sign in with **Continue with GitHub**.
2. Click **Add New… → Project**. Vercel lists your GitHub repos — find `saanjh`
   and click **Import**. (If you don't see it, click "Adjust GitHub App
   Permissions" and grant access to the repo.)
3. Vercel auto-detects Next.js. Leave the build settings exactly as they are —
   do not change the build command or output directory.
4. Before deploying, expand **Environment Variables** and add these two
   (names must match exactly):

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | your Project URL from step 1.3 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon public key from step 1.3 |

5. Click **Deploy**. Wait ~1–2 minutes. When it finishes you'll get a live URL
   like `https://saanjh.vercel.app`.

   > Add that URL to the top of `README.md`, commit, and push — Vercel will
   > redeploy automatically. Every future `git push` redeploys the site.

---

## 4. Test the live site

Open your Vercel URL and check the full flow end to end:

- [ ] Catalogue loads with 12 products and the category filter works
- [ ] Click a product → detail page opens
- [ ] **Sign in** → create an account (any email + 6-char password)
- [ ] Add a couple of items to the cart → cart count updates in the nav
- [ ] Open **Cart** → change quantities and remove an item
- [ ] **Proceed to checkout** → fill the shipping form → **Place order**
- [ ] You land on **Orders** with the confirmed order and item snapshot
- [ ] **Sign out**, sign in as a *different* account → confirm you can't see the
      first account's cart or orders (that's Row Level Security working)

---

## Troubleshooting

**Catalogue is empty / "could not be loaded."**
The schema didn't run, or the env vars are wrong. Re-run `supabase/schema.sql`,
and double-check both variable names and values in Vercel → Project → Settings →
Environment Variables. After editing env vars you must **redeploy**
(Deployments → ⋯ → Redeploy).

**Sign-up seems to do nothing / "Email not confirmed."**
Email confirmation is still ON. Go to Supabase → Authentication → Sign In / Up →
Email and turn **Confirm email** OFF, then try again.

**Vercel build fails.**
Open the build log. The most common cause is a missing environment variable —
make sure both `NEXT_PUBLIC_...` values are present, then redeploy.

**Images show a maroon tile with the product name instead of a photo.**
That's the built-in fallback doing its job — the source photo URL didn't load.
The store still works perfectly; you can swap any `image_url` in the `products`
table (Supabase → Table Editor) for a different photo URL if you like.
