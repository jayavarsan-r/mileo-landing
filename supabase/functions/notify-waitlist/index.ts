import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'

const RESEND_API_KEY     = Deno.env.get('RESEND_API_KEY')!
const NOTIFY_EMAIL       = 'harshavardhananrajasimhan@gmail.com'
const SHEETS_WEBHOOK_URL = Deno.env.get('SHEETS_WEBHOOK_URL')

serve(async (req) => {
  try {
    const payload = await req.json()
    const record  = payload.record
    const email   = record.email as string
    const signedAt = record.created_at as string

    // ── 1. Email notification via Resend ──────────────────────────────
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'RoadClaim <onboarding@resend.dev>',
        to:   [NOTIFY_EMAIL],
        subject: `🏍️ New Founding Rider: ${email}`,
        html: `
          <div style="font-family:monospace;background:#060709;color:#fff;padding:32px;border-radius:12px;max-width:480px">
            <p style="color:#D4C84A;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;margin:0 0 16px">RoadClaim · New Waitlist Signup</p>
            <p style="font-size:22px;font-weight:700;margin:0 0 8px">${email}</p>
            <p style="color:rgba(255,255,255,0.4);font-size:12px;margin:0">Signed up at ${new Date(signedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
          </div>
        `,
      }),
    })

    if (!emailRes.ok) {
      const body = await emailRes.text()
      console.error('Resend error:', body)
    }

    // ── 2. Append to Google Sheet via Apps Script webhook ─────────────
    if (SHEETS_WEBHOOK_URL) {
      await fetch(SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, signed_at: signedAt }),
      })
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('notify-waitlist error:', err)
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
