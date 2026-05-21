import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export async function addToWaitlist(email) {
  if (!supabase) {
    console.log('[dev] waitlist signup:', email)
    return { success: true }
  }
  const { error } = await supabase
    .from('waitlist')
    .insert({ email, source: 'landing_page' })
  if (error) {
    if (error.code === '23505') return { success: true } // already signed up
    return { success: false, error: error.message }
  }
  return { success: true }
}

export async function trackClick(eventType) {
  if (!supabase) return
  await supabase.from('click_events').insert({ event_type: eventType })
}

// Admin-only — requires service role key in production
// Here we use anon key but RLS blocks public reads, so this only works
// if you temporarily relax the SELECT policy for the admin route.
// For a simple setup, copy the service role key into VITE_SUPABASE_SERVICE_KEY
// and pass it as the second arg to createClient for admin calls.
export async function getAdminData() {
  if (!supabase) return { count: 0, recent: [], clicks: {} }
  const [countRes, recentRes, clicksRes] = await Promise.all([
    supabase.from('waitlist').select('id', { count: 'exact', head: true }),
    supabase.from('waitlist').select('email, created_at').order('created_at', { ascending: false }).limit(20),
    supabase.from('click_events').select('event_type'),
  ])
  const clicks = {}
  ;(clicksRes.data || []).forEach(e => {
    clicks[e.event_type] = (clicks[e.event_type] || 0) + 1
  })
  return {
    count: countRes.count ?? 0,
    recent: recentRes.data ?? [],
    clicks,
  }
}
