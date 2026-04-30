'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

function LoginContent() {
  const searchParams = useSearchParams();
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState(searchParams?.get('error') || '');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        // Registration flow
        // In a real app, we'd verify the invite code here via a Server Action
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username,
              full_name: username,
              invite_code: inviteCode
            }
          }
        });

        if (signUpError) throw signUpError;
        
        if (data.session) {
          router.push('/portal/dashboard');
        } else {
          setError('Please check your email to confirm your account.');
        }
      } else {
        // Login flow
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (signInError) throw signInError;
        
        router.push('/portal/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) setError(error.message);
  };

  return (
    <div className="auth-screen">
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">🛡️</div>
          <h1>ICEHC Portal</h1>
          <p className="auth-tagline">IIMS Cybersecurity & Ethical Hacking Club</p>
        </div>

        <form className="auth-form" onSubmit={handleAuth}>
          <h2>{isRegister ? 'Redeem Invite Code' : 'Member Login'}</h2>
          
          {isRegister && (
            <>
              <div className="form-group">
                <label>Username</label>
                <input 
                  type="text" 
                  placeholder="hacker1337" 
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Invite Code</label>
                <input 
                  type="text" 
                  placeholder="HACK-LAB-XXXX" 
                  value={inviteCode}
                  onChange={e => setInviteCode(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="member@iims.edu.np" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Processing...' : isRegister ? 'Initialize Access' : 'Authenticate'}
          </button>

          {!isRegister && (
            <>
              <div style={{ textAlign: 'center', margin: '1rem 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>OR</div>
              <button 
                type="button" 
                className="btn-google"
                onClick={handleGoogleLogin}
              >
                <img src="https://authjs.dev/img/providers/google.svg" alt="Google" />
                Continue with Google
              </button>
            </>
          )}

          <div className="auth-switch">
            {isRegister ? 'Already registered?' : 'Got an invite code?'}
            {' '}
            <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(!isRegister); }}>
              {isRegister ? 'Log in here' : 'Redeem here'}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="auth-screen">
        <div className="auth-container">
          <div className="auth-brand">
            <div className="auth-logo">🛡️</div>
            <h1>ICEHC Portal</h1>
            <p className="auth-tagline">Loading...</p>
          </div>
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
