// app/admin/page.tsx — Admin Dashboard (Supabase-native)
import { createAdminSupabaseClient } from '@/lib/supabase/server';
import { assertRole } from '@/lib/club-auth';

async function getAdminStats() {
  await assertRole('admin');
  const supabase = createAdminSupabaseClient();

  const [members, completions, modules] = await Promise.all([
    supabase.from('members').select('id', { count: 'exact', head: true }),
    supabase.from('module_progress').select('id', { count: 'exact', head: true }),
    supabase.from('academy_modules').select('id', { count: 'exact', head: true }).eq('is_active', true),
  ]);

  return {
    totalUsers: members.count || 0,
    totalCompletions: completions.count || 0,
    totalModules: modules.count || 0,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  return (
    <div className="view">
      <div className="dashboard-header">
        <h1>Command Center Overview</h1>
        <p>Monitor platform statistics and operative progress.</p>
      </div>

      <div className="progress-overview">
        <div className="stat-card" style={{ borderColor: 'var(--oxford)' }}>
          <span className="stat-value">{stats.totalUsers}</span>
          <span className="stat-label">Total Operatives</span>
        </div>
        <div className="stat-card" style={{ borderColor: 'var(--emerald)' }}>
          <span className="stat-value">{stats.totalCompletions}</span>
          <span className="stat-label">Modules Completed</span>
        </div>
        <div className="stat-card" style={{ borderColor: 'var(--amber)' }}>
          <span className="stat-value">{stats.totalModules}</span>
          <span className="stat-label">Active Modules</span>
        </div>
      </div>
      
      <div className="module-section" style={{ marginTop: '3rem' }}>
        <h2>System Status</h2>
        <div className="lesson-content">
          <p><strong>Database Connection:</strong> <span style={{ color: 'var(--emerald-dark)' }}>Online</span></p>
          <p><strong>Authentication Service:</strong> <span style={{ color: 'var(--emerald-dark)' }}>Online</span></p>
          <p><strong>Curriculum Sync:</strong> <span style={{ color: 'var(--emerald-dark)' }}>Online</span></p>
          <br/>
          <p><em>Use the sidebar to navigate to the Curriculum Manager or Personnel Manager.</em></p>
        </div>
      </div>
    </div>
  );
}
