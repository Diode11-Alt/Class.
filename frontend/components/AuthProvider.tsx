'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getAuth, onIdTokenChanged, User } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const auth = getAuth(app);
    return onIdTokenChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const token = await user.getIdToken();
        // Send token to our Next.js backend to set a session cookie if needed,
        // or just use it in API calls. We'll set a cookie for SSR.
        document.cookie = `token=${token}; path=/; max-age=3600; SameSite=Strict`;
      } else {
        document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
      setLoading(false);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
