// ── RoadClaim Waitlist → Google Sheets ───────────────────────────────────────
// Paste this entire file into Google Apps Script (script.google.com),
// then deploy as a Web App (Execute as: Me, Access: Anyone).
// Copy the /exec URL into Supabase Edge Function secrets as SHEETS_WEBHOOK_URL.

function doPost(e) {
  try {
    const data  = JSON.parse(e.postData.contents)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet()

    // Add header row if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Email', 'Signed Up (IST)', 'Row Added'])
      sheet.getRange(1, 1, 1, 3).setFontWeight('bold')
    }

    const signedAt = data.signed_at
      ? new Date(data.signed_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      : '—'

    sheet.appendRow([
      data.email,
      signedAt,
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
