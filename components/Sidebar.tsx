'use client';

import Link from 'next/link';
import { getAuth, signOut } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';

export default function Sidebar({ curriculum, progress, user }: { curriculum: any[], progress: string[], user: any }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    const auth = getAuth(app);
    await signOut(auth);
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.push('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">⚡</div>
        <div className="sidebar-title">CyberForge</div>
      </div>
      
      <div className="sidebar-user">
        <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div className="user-info">
          <span className="user-name">{user.name}</span>
          <span className="user-score">{user.xp} XP</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {curriculum.map((phase) => (
          <div key={phase.id}>
            <div className="nav-phase-label">{phase.title}</div>
            {phase.topics.map((topic: any) => {
              const isCompleted = progress.includes(topic.id);
              const isLocked = !phase.available; // Basic lock logic based on phase available
              const isActive = pathname === `/module/${topic.id}`;
              
              if (isLocked) {
                return (
                  <div key={topic.id} className="nav-item locked">
                    <span className="nav-check"><span className="nav-lock-icon">🔒</span></span>
                    <span className="nav-item-text">{topic.title}</span>
                  </div>
                );
              }

              return (
                <Link key={topic.id} href={`/module/${topic.id}`} className={`nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                  <span className="nav-check">{isCompleted ? '✓' : ''}</span>
                  <span className="nav-item-text">{topic.title}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn-logout">Sign Out</button>
      </div>
    </div>
  );
}
