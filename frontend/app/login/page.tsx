'use client';

import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const auth = getAuth(app);

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">⚡</div>
          <h1>CyberForge Academy</h1>
          <p className="auth-tagline">Forge your career in cybersecurity.</p>
        </div>

        <form className="auth-form" onSubmit={handleAuth}>
          <h2>{isRegister ? 'Create an Account' : 'Welcome Back'}</h2>
          
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="operator@cyberforge.com" 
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

          <div className="auth-error">{error}</div>

          <button type="submit" className="btn-primary">
            {isRegister ? 'Initialize Registration' : 'Authenticate'}
          </button>

          <div className="auth-switch">
            {isRegister ? 'Already an operative?' : 'New recruit?'}
            {' '}
            <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(!isRegister); }}>
              {isRegister ? 'Log in here' : 'Register here'}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
