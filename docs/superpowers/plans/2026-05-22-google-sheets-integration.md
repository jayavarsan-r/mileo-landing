# Google Sheets Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Capture waitlist signups (email, timestamp, source) directly from the frontend into a Google Sheet via a Google Apps Script web app webhook.

**Architecture:** When a user submits either the WaitlistModal or WaitlistSection form, a fire-and-forget POST is sent to a Google Apps Script `/exec` URL. The Apps Script appends a row with email, IST timestamp, source label, and row-added timestamp. `mode: 'no-cors'` with `text/plain` body bypasses CORS preflight — the standard workaround for Apps Script webhooks.

**Tech Stack:** React, Vite (env vars via `import.meta.env`), Google Apps Script

---

## File Map

| Action | File | Responsibility |
|--------|------|----------------|
| Create | `src/lib/sheets.js` | Fire-and-forget POST helper |
| Modify | `supabase/google-apps-script.js` | Add Source column |
| Modify | `src/components/WaitlistModal.jsx` | Call sheets helper on success |
| Modify | `src/components/WaitlistSection.jsx` | Call sheets helper on success |
| Modify | `.env.example` | Document `VITE_SHEETS_URL` |

---

### Task 1: Update Google Apps Script to capture Source

**Files:**
- Modify: `supabase/google-apps-script.js`

- [ ] **Step 1: Replace the file contents**

Open `supabase/google-apps-script.js` and replace with:

```js
// ── Mileo Waitlist → Google Sheets ───────────────────────────────────────
// Paste this entire file into Google Apps Script (script.google.com),
// then deploy as a Web App (Execute as: Me, Access: Anyone).
// Copy the /exec URL into VITE_SHEETS_URL in your .env file.

function doPost(e) {
  try {
    const data  = JSON.parse(e.postData.contents)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet()

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Email', 'Signed Up (IST)', 'Source', 'Row Added'])
      sheet.getRange(1, 1, 1, 4).setFontWeight('bold')
    }

    const signedAt = data.signed_at
      ? new Date(data.signed_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      : '—'

    sheet.appendRow([
      data.email,
      signedAt,
      data.source || '—',
      new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    ])

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add supabase/google-apps-script.js
git commit -m "feat: add source column to sheets apps script"
```

---

### Task 2: Create the sheets helper

**Files:**
- Create: `src/lib/sheets.js`

- [ ] **Step 1: Create the file**

```js
const SHEETS_URL = import.meta.env.VITE_SHEETS_URL

export async function logToSheets({ email, source }) {
  if (!SHEETS_URL) {
    console.log('[dev] sheets log skipped — set VITE_SHEETS_URL to enable', { email, source })
    return
  }
  try {
    await fetch(SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        email,
        source,
        signed_at: new Date().toISOString(),
      }),
    })
  } catch {
    // silent — never block the user on a sheets error
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/sheets.js
git commit -m "feat: add google sheets fire-and-forget helper"
```

---

### Task 3: Wire WaitlistModal to sheets

**Files:**
- Modify: `src/components/WaitlistModal.jsx`

- [ ] **Step 1: Add the import**

At the top of `src/components/WaitlistModal.jsx`, after the existing imports, add:

```js
import { logToSheets } from '../lib/sheets'
```

- [ ] **Step 2: Call logToSheets on success**

In the `submit` function, find:

```js
if (res.success) { setState('success'); localStorage.setItem('rc_wl', '1') }
```

Replace with:

```js
if (res.success) {
  setState('success')
  localStorage.setItem('rc_wl', '1')
  logToSheets({ email: email.trim().toLowerCase(), source: 'modal' })
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/WaitlistModal.jsx
git commit -m "feat: log modal signups to google sheets"
```

---

### Task 4: Wire WaitlistSection to sheets

**Files:**
- Modify: `src/components/WaitlistSection.jsx`

- [ ] **Step 1: Add the import**

At the top of `src/components/WaitlistSection.jsx`, after the existing imports, add:

```js
import { logToSheets } from '../lib/sheets'
```

- [ ] **Step 2: Call logToSheets on success**

In the `submit` function, find:

```js
if (res.success) { setState('success'); localStorage.setItem('rc_wl', '1') }
```

Replace with:

```js
if (res.success) {
  setState('success')
  localStorage.setItem('rc_wl', '1')
  logToSheets({ email: email.trim().toLowerCase(), source: 'section' })
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/WaitlistSection.jsx
git commit -m "feat: log section signups to google sheets"
```

---

### Task 5: Document the env var

**Files:**
- Modify: `.env.example`

- [ ] **Step 1: Add VITE_SHEETS_URL**

Append to `.env.example`:

```
# Google Sheets — paste the /exec URL from your deployed Apps Script web app
# See supabase/google-apps-script.js and supabase/SETUP.md for setup instructions
VITE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

- [ ] **Step 2: Commit**

```bash
git add .env.example
git commit -m "docs: add VITE_SHEETS_URL to env example"
```

---

## Manual Verification

Once the user provides the Google Sheet link and has deployed the Apps Script:

1. Copy the `/exec` URL from the Apps Script deployment
2. Add `VITE_SHEETS_URL=https://script.google.com/macros/s/.../exec` to your local `.env` file
3. Run `npm run dev`
4. Submit a test email via the "Claim Early Access" modal → check Sheet for a row with source `modal`
5. Submit a test email via the WaitlistSection form → check Sheet for a row with source `section`
6. Without `VITE_SHEETS_URL` set, console should log `[dev] sheets log skipped`

## Sheet Structure After Setup

| Email | Signed Up (IST) | Source | Row Added |
|-------|----------------|--------|-----------|
| test@example.com | 22/05/2026, 10:30:00 am | modal | 22/05/2026, 10:30:01 am |
| another@example.com | 22/05/2026, 11:00:00 am | section | 22/05/2026, 11:00:01 am |
