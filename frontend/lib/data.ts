// lib/data.ts — Direct Supabase data access layer
import { createClient, createAdminSupabaseClient } from '@/lib/supabase/server'

export async function getChallenges() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('ctf_challenges')
        .select('*')
        .eq('is_active', true)
        .order('points', { ascending: true })

    if (error) {
        console.error('Error fetching challenges:', error)
        return []
    }
    return data || []
}

export async function getUserProgress(memberId: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('module_progress')
        .select('module_id, completed_at')
        .eq('member_id', memberId)

    if (error) {
        console.error('Error fetching user progress:', error)
        return []
    }
    return data || []
}

export async function getCurriculum() {
    const supabase = await createClient()
    
    // Fetch phases with their modules
    const { data, error } = await supabase
        .from('academy_phases')
        .select(`
            *,
            modules:academy_modules(*)
        `)
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching curriculum:', error)
        return []
    }
    return data || []
}

export async function getModuleData(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('academy_modules')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching module data:', error)
        return null
    }
    return data
}

export async function completeModule(memberId: string, moduleId: string) {
    // Use admin client for upsert since RLS INSERT policy may be restrictive
    const supabase = createAdminSupabaseClient()
    const { error } = await supabase
        .from('module_progress')
        .upsert({
            member_id: memberId,
            module_id: moduleId,
            completed_at: new Date().toISOString()
        })

    if (error) {
        console.error('Error completing module:', error)
        return { success: false, error: error.message }
    }
    return { success: true }
}
