// lib/club-auth.ts — Auth helpers backed by real Supabase
import { createClient, createAdminSupabaseClient } from '@/lib/supabase/server'

export async function getSession() {
    const supabase = await createClient()
    const { data: { session } } = await supabase.auth.getSession()
    return session
}

export async function getUser() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    return user
}

export async function getMember(userId: string) {
    const supabase = createAdminSupabaseClient()

    // Try to find member by user_id
    const { data: member, error } = await supabase
        .from('members')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle()

    if (error) {
        console.error('getMember error:', error)
        return null
    }

    return member
}

export async function getMemberByEmail(email: string) {
    const supabase = createAdminSupabaseClient()

    const { data: member, error } = await supabase
        .from('members')
        .select('*')
        .eq('email', email)
        .maybeSingle()

    if (error) {
        console.error('getMemberByEmail error:', error)
        return null
    }

    return member
}

export async function upsertMember(data: {
    email: string
    full_name?: string
    avatar_url?: string
    user_id?: string
}) {
    const supabase = createAdminSupabaseClient()

    // Check if member exists
    const existing = await getMemberByEmail(data.email)

    // Determine role based on email
    const assignedRole = data.email === 'sujalmainali11@gmail.com' ? 'superadmin' : 'member'

    if (existing) {
        // Update existing member
        const { data: updated, error } = await supabase
            .from('members')
            .update({
                full_name: data.full_name || existing.full_name,
                avatar_url: data.avatar_url || existing.avatar_url,
                user_id: data.user_id || existing.user_id,
                role: data.email === 'sujalmainali11@gmail.com' ? 'superadmin' : existing.role, // Force superadmin if email matches
            })
            .eq('id', existing.id)
            .select()
            .single()

        if (error) console.error('upsertMember update error:', error)
        return updated || existing
    } else {
        // Create new member
        const { data: created, error } = await supabase
            .from('members')
            .insert({
                email: data.email,
                full_name: data.full_name || data.email.split('@')[0],
                avatar_url: data.avatar_url,
                user_id: data.user_id,
                role: assignedRole,
                status: 'approved',
            })
            .select()
            .single()

        if (error) console.error('upsertMember insert error:', error)
        return created
    }
}

export async function assertRole(role: string) {
    const user = await getUser()
    if (!user) throw new Error('Unauthorized')

    const member = await getMember(user.id)
    if (!member) throw new Error('Forbidden: Member profile not found')

    if (role === 'admin') {
        if (!['superadmin', 'admin'].includes(member.role)) {
            throw new Error('Forbidden: Admin access required')
        }
    } else if (member.role !== role) {
        throw new Error(`Forbidden: ${role} role required`)
    }

    return member
}

export async function assertSuperadminOrPresident() {
    const member = await assertRole('member') // Base check
    if (!['superadmin', 'admin'].includes(member.role)) {
        throw new Error('Forbidden')
    }
    return member
}

export async function assertSuperadminOrPresidentOrAdmin() {
    return assertRole('admin')
}

export function handleAuthError(err: any) {
    console.error('Auth Error:', err)
    return Response.json({ error: 'Unauthorized or Internal Server Error' }, { status: 401 })
}
