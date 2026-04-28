const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } = require('firebase/auth');
const { createClient } = require('@supabase/supabase-js');

// 1. Setup Firebase Client
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 2. Setup Supabase Admin Client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("❌ Missing Supabase URL or Service Role Key in environment variables.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function createSuperAdmin() {
  const email = "sujalmainali11@gmail.com";
  const password = "sujal123";

  console.log(`Setting up Super Admin for: ${email}...`);

  let uid;
  try {
    // Attempt to create the user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    uid = userCredential.user.uid;
    console.log("✅ Firebase user created successfully.");
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      console.log("⚠️ Firebase user already exists. Attempting to sign in to get UID...");
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        uid = userCredential.user.uid;
        console.log("✅ Successfully retrieved existing UID.");
      } catch (signInError) {
        console.error("❌ Failed to sign in. Please verify the password hasn't been changed.", signInError.message);
        process.exit(1);
      }
    } else {
      console.error("❌ Failed to create Firebase user:", error.message);
      process.exit(1);
    }
  }

  // Now, add the user to Supabase profiles with role 'admin'
  console.log(`Assigning 'admin' role to UID: ${uid}...`);
  
  const { error: dbError } = await supabase.from('profiles').upsert({
    user_id: uid,
    email: email,
    role: 'admin'
  });

  if (dbError) {
    console.error("❌ Failed to assign admin role in Supabase:", dbError.message);
    // If table doesn't exist, tell the user to run the schema_roles.sql
    if (dbError.code === 'PGRST205') {
      console.error("\n👉 It looks like the 'profiles' table doesn't exist yet.");
      console.error("👉 Please copy the contents of 'schema_roles.sql' and run it in the Supabase SQL Editor first!");
    }
    process.exit(1);
  }

  console.log("🎉 Super Admin setup complete! You can now log in with these credentials.");
  process.exit(0);
}

createSuperAdmin();
