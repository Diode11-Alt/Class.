// lib/supabase/client.ts — Real Supabase browser client
import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/lib/database'

export const createClient = () => {
    return createBrowserClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
}
