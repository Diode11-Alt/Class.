'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function Sidebar({ challenges, progress, user }: { challenges: any[], progress: string[], user: any }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  // Group challenges by category
  const categories = challenges.reduce((acc, challenge) => {
    if (!acc[challenge.category]) acc[challenge.category] = [];
    acc[challenge.category].push(challenge);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">⚡</div>
        <div className="sidebar-title">HackLab</div>
      </div>
      
      <div className="sidebar-user">
        <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div className="user-info">
          <span className="user-name">{user.name}</span>
          <span className="user-score">{user.xp} XP</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {Object.keys(categories).map((category) => (
          <div key={category}>
            <div className="nav-phase-label" style={{ textTransform: 'uppercase' }}>{category}</div>
            {categories[category].map((challenge: any) => {
              const isCompleted = progress.includes(challenge.id);
              const isActive = pathname === `/challenge/${challenge.slug}`;

              return (
                <Link key={challenge.id} href={`/challenge/${challenge.slug}`} className={`nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                  <span className="nav-check">{isCompleted ? '✓' : ''}</span>
                  <span className="nav-item-text">{challenge.title}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn-logout">Disconnect</button>
      </div>
    </div>
  );
}
