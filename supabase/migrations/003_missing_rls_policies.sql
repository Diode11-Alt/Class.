-- supabase/migrations/003_missing_rls_policies.sql
-- Adds INSERT/UPDATE/DELETE policies missing from initial migrations

-- ═══════════════════════════════════════════════════════════════════════════════
-- MEMBERS: Allow admins to manage, allow insert via trigger (already handled)
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Admins can manage all members" ON public.members
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members m
            WHERE m.user_id = auth.uid()
            AND m.role IN ('admin', 'superadmin')
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- POSTS: Approved members can create, authors can edit/delete
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Approved members can create posts" ON public.posts
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND status = 'approved'
        )
    );

CREATE POLICY "Authors can update their own posts" ON public.posts
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = posts.author_id AND user_id = auth.uid()
        )
    );

CREATE POLICY "Authors can delete their own posts" ON public.posts
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = posts.author_id AND user_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all posts" ON public.posts
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND role IN ('admin', 'superadmin')
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- POST REACTIONS: Members can manage their own reactions
-- ═══════════════════════════════════════════════════════════════════════════════

ALTER TABLE public.post_reactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view reactions" ON public.post_reactions
    FOR SELECT USING (true);

CREATE POLICY "Members can add reactions" ON public.post_reactions
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = post_reactions.member_id AND user_id = auth.uid() AND status = 'approved'
        )
    );

CREATE POLICY "Members can remove their own reactions" ON public.post_reactions
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = post_reactions.member_id AND user_id = auth.uid()
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- POST COMMENTS: Members can comment, authors can edit/delete their own
-- ═══════════════════════════════════════════════════════════════════════════════

ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view comments" ON public.post_comments
    FOR SELECT USING (true);

CREATE POLICY "Approved members can create comments" ON public.post_comments
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = post_comments.author_id AND user_id = auth.uid() AND status = 'approved'
        )
    );

CREATE POLICY "Authors can delete their own comments" ON public.post_comments
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = post_comments.author_id AND user_id = auth.uid()
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- NOTIFICATIONS: Users can read and update (mark read) their own
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Users can view their own notifications" ON public.notifications
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = notifications.recipient_id AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update their own notifications" ON public.notifications
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = notifications.recipient_id AND user_id = auth.uid()
        )
    );

CREATE POLICY "Admins can create notifications" ON public.notifications
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND role IN ('admin', 'superadmin')
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- EVENT RSVPS: Members can manage their own RSVPs
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Members can view RSVPs" ON public.event_rsvps
    FOR SELECT USING (true);

CREATE POLICY "Approved members can RSVP" ON public.event_rsvps
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = event_rsvps.member_id AND user_id = auth.uid() AND status = 'approved'
        )
    );

CREATE POLICY "Members can update their own RSVPs" ON public.event_rsvps
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = event_rsvps.member_id AND user_id = auth.uid()
        )
    );

CREATE POLICY "Members can cancel their own RSVPs" ON public.event_rsvps
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = event_rsvps.member_id AND user_id = auth.uid()
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- EVENTS: Admins can create/edit/delete
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Admins can manage events" ON public.public_events
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND role IN ('admin', 'superadmin')
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- MODULE PROGRESS: Users can insert their own completion records
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Users can insert their own progress" ON public.module_progress
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = module_progress.member_id AND user_id = auth.uid() AND status = 'approved'
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- CTF SOLVES: Users can insert their own solves (validated server-side)
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Users can insert their own solves" ON public.ctf_solves
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE id = ctf_solves.member_id AND user_id = auth.uid() AND status = 'approved'
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- ACADEMY: Admin management policies
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Admins can manage phases" ON public.academy_phases
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND role IN ('admin', 'superadmin')
        )
    );

CREATE POLICY "Admins can manage modules" ON public.academy_modules
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND role IN ('admin', 'superadmin')
        )
    );

-- ═══════════════════════════════════════════════════════════════════════════════
-- CTF CHALLENGES: Admin management
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE POLICY "Admins can manage challenges" ON public.ctf_challenges
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members
            WHERE user_id = auth.uid() AND role IN ('admin', 'superadmin')
        )
    );
