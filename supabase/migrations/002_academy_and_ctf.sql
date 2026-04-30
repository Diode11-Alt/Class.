-- supabase/migrations/002_academy_and_ctf.sql

-- Academy Phases
CREATE TABLE IF NOT EXISTS public.academy_phases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Academy Modules
CREATE TABLE IF NOT EXISTS public.academy_modules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phase_id UUID REFERENCES public.academy_phases(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT, -- Markdown or JSON for rich content
    order_index INTEGER NOT NULL DEFAULT 0,
    points INTEGER NOT NULL DEFAULT 10,
    video_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Module Progress
CREATE TABLE IF NOT EXISTS public.module_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
    module_id UUID NOT NULL REFERENCES public.academy_modules(id) ON DELETE CASCADE,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(member_id, module_id)
);

-- CTF Challenges
CREATE TABLE IF NOT EXISTS public.ctf_challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    flag TEXT NOT NULL,
    points INTEGER NOT NULL DEFAULT 50,
    category TEXT NOT NULL DEFAULT 'General',
    difficulty TEXT NOT NULL DEFAULT 'Easy',
    hint TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- CTF Solves
CREATE TABLE IF NOT EXISTS public.ctf_solves (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    challenge_id UUID NOT NULL REFERENCES public.ctf_challenges(id) ON DELETE CASCADE,
    member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
    solved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(member_id, challenge_id)
);

-- Enable RLS
ALTER TABLE public.academy_phases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academy_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ctf_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ctf_solves ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Active phases are viewable by approved members" ON public.academy_phases
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.members WHERE user_id = auth.uid() AND status = 'approved'
    ));

CREATE POLICY "Active modules are viewable by approved members" ON public.academy_modules
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.members WHERE user_id = auth.uid() AND status = 'approved'
    ));

CREATE POLICY "Users can view their own module progress" ON public.module_progress
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.members WHERE id = member_id AND user_id = auth.uid()
    ));

CREATE POLICY "Active challenges are viewable by approved members" ON public.ctf_challenges
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.members WHERE user_id = auth.uid() AND status = 'approved'
    ));

CREATE POLICY "Users can view their own solves" ON public.ctf_solves
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.members WHERE id = member_id AND user_id = auth.uid()
    ));
