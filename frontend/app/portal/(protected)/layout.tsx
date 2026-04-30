import { redirect } from 'next/navigation'
import AppShell from '@/components/layout/AppShell'
import { getMemberByEmail, getUser } from '@/lib/club-auth'
import { createAdminSupabaseClient } from '@/lib/supabase/server'

export default async function ProtectedPortalLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const user = await getUser()

    if (!user) {
        redirect('/login')
    }

    // Fetch real member data from Supabase
    const member = await getMemberByEmail(user.email || '') || {
        id: user.id,
        full_name: user.user_metadata?.full_name || 'Member',
        email: user.email || '',
        role: 'member',
        status: 'approved',
        avatar_url: user.user_metadata?.avatar_url || null,
        club_post: 'Member',
        points: 0,
    }

    // Fetch unread notifications count
    const adminSupabase = createAdminSupabaseClient()
    const { count: unreadNotifications } = await adminSupabase
        .from('notifications')
        .select('id', { count: 'exact', head: true })
        .eq('recipient_id', member.id)
        .eq('is_read', false)

    return (
        <AppShell member={member} unreadNotifications={unreadNotifications || 0}>
            {children}
        </AppShell>
    )
}
