import { redirect } from 'next/navigation'
import { assertRole } from '@/lib/club-auth'
import Link from 'next/link'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let adminMember
  try {
    adminMember = await assertRole('admin')
  } catch (err) {
    redirect('/login')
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
            <span className="user-name">{adminMember.full_name}</span>
            <span className="user-score" style={{color: 'var(--red)'}}>{adminMember.email}</span>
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
          <Link href="/portal/dashboard" className="nav-item">
            <span className="nav-item-text">Exit to Portal</span>
          </Link>
        </nav>
      </div>
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}
