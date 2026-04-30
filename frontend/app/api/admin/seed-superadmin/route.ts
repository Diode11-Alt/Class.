// app/api/admin/seed-superadmin/route.ts — One-time superadmin seeding
import { createAdminSupabaseClient } from '@/lib/supabase/server'
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

const SUPERADMIN_EMAILS = (process.env.SUPERADMIN_EMAILS || 'sujalmainali11@gmail.com').split(',').map(e => e.trim().toLowerCase())

export async function POST() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user?.email || !SUPERADMIN_EMAILS.includes(user.email.toLowerCase())) {
      return NextResponse.json({ error: 'Unauthorized. Your email is not in the superadmin list.' }, { status: 403 })
    }

    const adminSupabase = createAdminSupabaseClient()
    const email = user.email.toLowerCase()

    // Check existing member
    const { data: existing } = await adminSupabase
      .from('members')
      .select('id')
      .eq('email', email)
      .maybeSingle()

    if (existing) {
      // Update existing to superadmin + approved
      const { error } = await adminSupabase
        .from('members')
        .update({
          role: 'superadmin',
          status: 'approved',
          user_id: user.id,
          avatar_url: user.user_metadata?.avatar_url || null,
          full_name: user.user_metadata?.full_name || email.split('@')[0],
          club_post: 'Superadmin',
        })
        .eq('id', existing.id)

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
      return NextResponse.json({ message: 'Existing member promoted to superadmin', id: existing.id })
    } else {
      // Create new superadmin member
      const { data: created, error } = await adminSupabase
        .from('members')
        .insert({
          email,
          user_id: user.id,
          full_name: user.user_metadata?.full_name || email.split('@')[0],
          avatar_url: user.user_metadata?.avatar_url || null,
          role: 'superadmin',
          status: 'approved',
          club_post: 'Superadmin',
          points: 0,
        })
        .select('id')
        .single()

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
      return NextResponse.json({ message: 'Superadmin member created', id: created?.id })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
