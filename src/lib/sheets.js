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
