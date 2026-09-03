import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(url, anonKey, {
  realtime: { params: { eventsPerSecond: 10 } },
})

// Secondary project for sync-gap monitoring (old maven-http-worker project)
const oldUrl = process.env.NEXT_PUBLIC_SUPABASE_OLD_URL
const oldKey = process.env.NEXT_PUBLIC_SUPABASE_OLD_ANON_KEY

export const supabaseOld = oldUrl && oldKey
  ? createClient(oldUrl, oldKey)
  : null
