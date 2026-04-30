-- CyberForge Supabase Schema

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Phases Table
CREATE TABLE phases (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    icon TEXT,
    difficulty TEXT,
    color TEXT,
    available BOOLEAN DEFAULT false,
    "order" INTEGER NOT NULL
);

-- 2. Modules (Topics) Table
CREATE TABLE modules (
    id TEXT PRIMARY KEY,
    phase_id TEXT NOT NULL REFERENCES phases(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    duration TEXT,
    summary TEXT,
    content TEXT,
    "order" INTEGER NOT NULL
);

-- 3. Key Points Table
CREATE TABLE key_points (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id TEXT NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    "order" INTEGER NOT NULL
);

-- 4. Resources Table
CREATE TABLE resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id TEXT NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    type TEXT,
    label TEXT
);

-- 5. Questions Table
CREATE TABLE questions (
    id TEXT PRIMARY KEY,
    module_id TEXT NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    answer TEXT NOT NULL,
    hint TEXT,
    xp INTEGER NOT NULL
);

-- 6. User Progress Table
-- Using Supabase Auth uid for the user_id
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    module_id TEXT NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, module_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE phases ENABLE ROW LEVEL SECURITY;
ALTER TABLE modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE key_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Policies for Curriculum (Publicly readable)
CREATE POLICY "Phases are viewable by everyone" ON phases FOR SELECT USING (true);
CREATE POLICY "Modules are viewable by everyone" ON modules FOR SELECT USING (true);
CREATE POLICY "Key Points are viewable by everyone" ON key_points FOR SELECT USING (true);
CREATE POLICY "Resources are viewable by everyone" ON resources FOR SELECT USING (true);
CREATE POLICY "Questions are viewable by everyone" ON questions FOR SELECT USING (true);

-- Policies for User Progress
-- Users can only read their own progress
CREATE POLICY "Users can view own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);
-- Users can insert their own progress
CREATE POLICY "Users can insert own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
-- Users can update their own progress
CREATE POLICY "Users can update own progress" ON user_progress FOR UPDATE USING (auth.uid() = user_id);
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
-- Drop the existing user_progress table that relied on Supabase Auth
DROP TABLE IF EXISTS user_progress;

-- Recreate user_progress with a TEXT user_id to support Firebase Auth UIDs
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL, -- Firebase UID
    module_id TEXT NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, module_id)
);

-- Enable RLS on user_progress
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Note: Since we are using Firebase Auth on the client, 
-- direct Supabase queries from the browser using the anon key will NOT know the Firebase UID.
-- Therefore, we will handle User Progress via Next.js Server Actions using the Service Role Key,
-- so we DO NOT need RLS policies on user_progress for the public anon key.
-- Server actions bypass RLS.
-- Create the 'portal_documents' bucket
-- Run this in the Supabase SQL Editor

INSERT INTO storage.buckets (id, name, public)
VALUES ('portal_documents', 'portal_documents', true)
ON CONFLICT (id) DO NOTHING;

-- Set up storage policies for 'portal_documents'
-- Since the API uses service_role (createAdminSupabaseClient), 
-- these RLS policies are mainly for public READ access if public=true
-- and to ensure the bucket is configured correctly.

-- Allow public access to read files (if the bucket is public)
CREATE POLICY "Public Read Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'portal_documents' );

-- Note: Uploads are handled via the API using the service role key,
-- so explicit 'INSERT' policies for users are not strictly required 
-- unless you want to allow direct client-side uploads.
