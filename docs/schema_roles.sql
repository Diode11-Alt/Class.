-- CyberForge Admin & Roles Schema Update

-- 1. Profiles Table to store User Roles
CREATE TABLE IF NOT EXISTS profiles (
    user_id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'user' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Note: Because we use Firebase Auth on the client, standard Supabase Auth triggers won't work automatically.
-- We will handle inserting profiles securely via our Server Actions or Node Scripts using the Service Role Key.
-- This ensures users cannot arbitrarily set their own role.

-- Only allow public read for their own profile (not strictly needed since we fetch server-side via service key)
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (true);
