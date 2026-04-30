// app/portal/ctf/page.tsx — IIMS IT Club CTF Arena
import { createAdminSupabaseClient } from '@/lib/supabase/server'
import CTFClient from '@/components/portal/CTFClient'
import { redirect } from 'next/navigation'
import { getUser, getMember } from '@/lib/club-auth'

export default async function CTFPage() {
    const user = await getUser()
    if (!user) redirect('/login')

    const member = await getMember(user.id)
    if (!member) redirect('/portal/pending')

    const supabase = createAdminSupabaseClient()

    // Fetch challenges
    const { data: challenges } = await supabase
        .from('ctf_challenges')
        .select('id, title, description, category, difficulty, points, is_active, hint, created_at')

    const activeChallenges = (challenges || []).filter((c: any) => c.is_active)

    // Fetch user solves
    const { data: userSolves } = await supabase
        .from('ctf_solves')
        .select('challenge_id')
        .eq('member_id', member.id)

    const solvedIds = new Set(userSolves?.map((s: any) => s.challenge_id))

    const formattedChallenges = activeChallenges.map((c: any) => ({
        ...c,
        solved: solvedIds.has(c.id)
    }))

    // Fetch leaderboard
    const { data: leaderboard } = await supabase
        .from('members')
        .select('id, full_name, points, avatar_url')
        .order('points', { ascending: false })
        .limit(10)

    // Get current user rank
    const { count: rankCount } = await supabase
        .from('members')
        .select('id', { count: 'exact', head: true })
        .gt('points', member.points || 0)

    const userRank = (rankCount || 0) + 1

    return (
        <CTFClient
            challenges={formattedChallenges}
            leaderboard={leaderboard || []}
            userPoints={member.points || 0}
            userRank={userRank}
        />
    )
}
