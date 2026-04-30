'use server'

import { createClient, createAdminSupabaseClient } from '@/lib/supabase/server'
import { getUser, getMember } from '@/lib/club-auth'
import { revalidatePath } from 'next/cache'

export async function toggleRSVPAction(eventId: string) {
    try {
        const user = await getUser()
        if (!user) throw new Error('Not authenticated')

        const member = await getMember(user.id)
        if (!member) throw new Error('Member profile not found')

        const supabase = await createClient()

        // Check current RSVP status
        const { data: existing } = await supabase
            .from('event_rsvps')
            .select('id, status')
            .eq('event_id', eventId)
            .eq('member_id', member.id)
            .maybeSingle()

        if (existing) {
            // If already going, remove RSVP (toggle off)
            const { error } = await supabase
                .from('event_rsvps')
                .delete()
                .eq('id', existing.id)

            if (error) throw error
        } else {
            // Otherwise, add RSVP
            const { error } = await supabase
                .from('event_rsvps')
                .insert({
                    event_id: eventId,
                    member_id: member.id,
                    status: 'going'
                })

            if (error) throw error
        }

        revalidatePath('/portal/events')
        revalidatePath(`/portal/events/${eventId}`)
        revalidatePath('/portal/dashboard')
        
        return { success: true }
    } catch (error: any) {
        console.error('RSVP Toggle Error:', error)
        return { success: false, error: error.message }
    }
}
