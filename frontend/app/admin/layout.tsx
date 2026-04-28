import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/firebaseAdmin';
import { getUserRole } from '@/lib/adminData';
import Link from 'next/link';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const userRecord = await verifyToken(token);
  if (!userRecord) {
    redirect('/login');
  }

  const role = await getUserRole(userRecord.uid);
  
  if (role !== 'admin') {
    // Normal users get kicked back to the standard dashboard
    redirect('/');
  }

  return (
    <div className="app-screen">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">🛡️</div>
          <div className="sidebar-title" style={{color: 'var(--red)'}}>Command Center</div>
        </div>
        <div className="sidebar-user">
          <div className="user-avatar" style={{background: 'var(--red)'}}>A</div>
          <div className="user-info">
            <span className="user-name">Super Admin</span>
            <span className="user-score" style={{color: 'var(--red)'}}>{userRecord.email}</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-phase-label">System Management</div>
          <Link href="/admin" className="nav-item">
            <span className="nav-item-text">Dashboard Overview</span>
          </Link>
          <Link href="/admin/curriculum" className="nav-item">
            <span className="nav-item-text">Manage Curriculum</span>
          </Link>
          <Link href="/admin/users" className="nav-item">
            <span className="nav-item-text">Manage Personnel</span>
          </Link>
          <div className="nav-phase-label">Return</div>
          <Link href="/" className="nav-item">
            <span className="nav-item-text">Exit to User Dashboard</span>
          </Link>
        </nav>
      </div>
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}
