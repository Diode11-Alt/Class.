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
