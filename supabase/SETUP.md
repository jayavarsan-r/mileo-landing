# RoadClaim Backend Setup

## What this does
Every waitlist signup → stored in Supabase → Edge Function fires → you get an email + row added to Google Sheet.

---

## Step 1 — Create Supabase project (5 min)

1. Go to https://supabase.com → New project → name it `roadclaim`
2. Save the **Project URL** and **anon public key** from Settings → API
3. In the SQL Editor, paste and run the contents of `supabase/schema.sql`
4. Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

---

## Step 2 — Get a Resend API key (2 min)

1. Go to https://resend.com → sign up free (100 emails/day free)
2. API Keys → Create API Key → copy it

---

## Step 3 — Set up Google Sheet webhook (5 min)

1. Go to https://sheets.google.com → create a new blank sheet, name it **RoadClaim Waitlist**
2. Extensions → Apps Script → delete the default code
3. Paste the entire contents of `supabase/google-apps-script.js`
4. Click **Save**, then **Deploy → New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy** → copy the `/exec` URL (looks like `https://script.google.com/macros/s/AK.../exec`)

---

## Step 4 — Deploy the Edge Function (5 min)

Install Supabase CLI if you haven't:
```bash
brew install supabase/tap/supabase
```

Login and link your project:
```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
```
(Project ref is the part after `https://` and before `.supabase.co`)

Set the secrets:
```bash
supabase secrets set RESEND_API_KEY=re_xxxxxxxxxxxx
supabase secrets set SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
```

Deploy the function:
```bash
supabase functions deploy notify-waitlist --no-verify-jwt
```

Copy the deployed function URL — it looks like:
`https://xxxx.supabase.co/functions/v1/notify-waitlist`

---

## Step 5 — Set up the Database Webhook (2 min)

1. Supabase dashboard → Database → Webhooks → Create a new hook
2. Name: `notify_on_waitlist_insert`
3. Table: `waitlist`
4. Events: check **INSERT** only
5. Type: **HTTP Request**
6. URL: paste the Edge Function URL from Step 4
7. HTTP method: **POST**
8. Save

---

## Done

Test it: submit your own email on the landing page.  
You should receive an email at harshavardhananrajasimhan@gmail.com within seconds, and a new row will appear in the Google Sheet.
