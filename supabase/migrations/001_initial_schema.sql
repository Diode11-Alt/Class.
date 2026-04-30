-- supabase/migrations/001_initial_schema.sql

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Enums
CREATE TYPE user_role AS ENUM ('member', 'bod', 'admin', 'superadmin');
CREATE TYPE user_status AS ENUM ('pending', 'approved', 'rejected', 'banned');
CREATE TYPE event_type AS ENUM ('workshop', 'ctf', 'hackathon', 'seminar', 'meetup', 'competition', 'other');
CREATE TYPE rsvp_status AS ENUM ('going', 'maybe', 'not_going');

-- Members table
CREATE TABLE IF NOT EXISTS public.members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE, -- REFERENCES auth.users(id) ON DELETE SET NULL
    full_name TEXT,
    email TEXT UNIQUE NOT NULL,
    role user_role NOT NULL DEFAULT 'member',
    status user_status NOT NULL DEFAULT 'pending',
    club_post TEXT,
    avatar_url TEXT,
    bio TEXT,
    points INTEGER NOT NULL DEFAULT 0,
    student_id TEXT,
    github_url TEXT,
    linkedin_url TEXT,
    program TEXT,
    intake TEXT,
    skills TEXT[],
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deactivation_requested_at TIMESTAMPTZ,
    deactivation_reason TEXT,
    is_public_profile BOOLEAN NOT NULL DEFAULT true,
    display_order INTEGER NOT NULL DEFAULT 0
);

-- Posts / Announcements
CREATE TABLE IF NOT EXISTS public.posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    title TEXT,
    type TEXT NOT NULL DEFAULT 'announcement',
    is_pinned BOOLEAN NOT NULL DEFAULT false,
    image_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Events
CREATE TABLE IF NOT EXISTS public.public_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_by UUID NOT NULL REFERENCES public.members(id),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    short_desc TEXT,
    event_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ,
    location TEXT,
    meeting_link TEXT,
    cover_image_url TEXT,
    type event_type NOT NULL DEFAULT 'other',
    max_attendees INTEGER,
    is_published BOOLEAN NOT NULL DEFAULT false,
    is_registration_required BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Notifications
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    link TEXT,
    is_read BOOLEAN NOT NULL DEFAULT false,
    type TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Event RSVPs
CREATE TABLE IF NOT EXISTS public.event_rsvps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.public_events(id) ON DELETE CASCADE,
    member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
    status rsvp_status NOT NULL DEFAULT 'going',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(event_id, member_id)
);

-- Enable RLS
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_rsvps ENABLE ROW LEVEL SECURITY;

-- Basic Policies (To be refined)
CREATE POLICY "Public profiles are viewable by everyone" ON public.members
    FOR SELECT USING (is_public_profile = true OR status = 'approved');

CREATE POLICY "Users can update their own profile" ON public.members
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Approved members can view posts" ON public.posts
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.members WHERE user_id = auth.uid() AND status = 'approved'
    ));

-- Published events are viewable by everyone
CREATE POLICY "Published events are viewable by everyone" ON public.public_events
    FOR SELECT USING (is_published = true);

-- NEW: Trigger for automatic member creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.members (user_id, email, full_name, role, status)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
        'member',
        'pending'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
