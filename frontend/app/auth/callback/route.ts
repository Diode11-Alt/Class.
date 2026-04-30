import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminSupabaseClient } from '@/lib/supabase/server'

const SUPERADMIN_EMAILS = (process.env.SUPERADMIN_EMAILS || 'sujalmainali11@gmail.com').split(',').map(e => e.trim().toLowerCase())

export async function GET(request: Request) {
  try {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/portal/dashboard'

    if (code) {
      const supabase = await createClient()
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      if (error) {
        console.error('Auth Exchange Error:', error)
        return NextResponse.redirect(`${origin}/login?error=Authentication failed`)
      }

      // Get the authenticated user
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await ensureMemberRecord(user)
      }

      return NextResponse.redirect(`${origin}${next}`)
    }

    return NextResponse.redirect(`${origin}/login?error=Authentication failed`)
  } catch (error) {
    console.error('Callback Route 500:', error)
    return NextResponse.redirect(`${new URL(request.url).origin}/login?error=Server error`)
  }
}

/**
 * Ensures a member record exists for the authenticated user.
 * Auto-approves superadmin emails. Links auth user to member row.
 */
async function ensureMemberRecord(user: any) {
  const adminSupabase = createAdminSupabaseClient()
  const email = (user.email || '').toLowerCase()
  const isSuperadmin = SUPERADMIN_EMAILS.includes(email)

  // Check if member already exists by email
  const { data: existing } = await adminSupabase
    .from('members')
    .select('id, status, role, user_id')
    .eq('email', email)
    .maybeSingle()

  if (existing) {
    // Update: link user_id if missing, auto-promote superadmins
    const updates: Record<string, any> = {}

    if (!existing.user_id || existing.user_id !== user.id) {
      updates.user_id = user.id
    }
    if (isSuperadmin) {
      updates.role = 'superadmin'
      updates.status = 'approved'
    } else if (existing.status === 'pending' || !existing.status) {
      // Leave as pending for non-superadmins — admin will approve
    }

    // Always update avatar/name from Google
    updates.avatar_url = user.user_metadata?.avatar_url || undefined
    updates.full_name = user.user_metadata?.full_name || undefined

    // Clean undefined values
    Object.keys(updates).forEach(k => updates[k] === undefined && delete updates[k])

    if (Object.keys(updates).length > 0) {
      await adminSupabase
        .from('members')
        .update(updates)
        .eq('id', existing.id)
    }
  } else {
    // Create new member
    await adminSupabase
      .from('members')
      .insert({
        email,
        user_id: user.id,
        full_name: user.user_metadata?.full_name || email.split('@')[0],
        avatar_url: user.user_metadata?.avatar_url || null,
        role: isSuperadmin ? 'superadmin' : 'member',
        status: isSuperadmin ? 'approved' : 'pending',
        club_post: isSuperadmin ? 'Superadmin' : 'Member',
        points: 0,
      })
  }
}
