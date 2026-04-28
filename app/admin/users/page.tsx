import { getAllProfiles } from '@/lib/adminData';

export default async function AdminUsersPage() {
  const profiles = await getAllProfiles();

  return (
    <div className="view">
      <div className="dashboard-header">
        <h1>Personnel Manager</h1>
        <p>Review registered operatives and their clearance levels.</p>
      </div>

      <div className="module-section" style={{ marginTop: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)' }}>
          <thead style={{ backgroundColor: 'var(--oxford-faded)', textAlign: 'left' }}>
            <tr>
              <th style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Email</th>
              <th style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Role</th>
              <th style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Completed Modules</th>
              <th style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Total XP</th>
              <th style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Joined</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((profile: any) => (
              <tr key={profile.user_id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{profile.email}</td>
                <td style={{ padding: '1rem' }}>
                  <span className={`status-badge ${profile.role === 'admin' ? 'unlocked' : 'completed'}`} style={{ backgroundColor: profile.role === 'admin' ? 'var(--red-light)' : undefined, color: profile.role === 'admin' ? 'var(--red)' : undefined }}>
                    {profile.role}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>{profile.completedModules}</td>
                <td style={{ padding: '1rem', color: 'var(--emerald-dark)', fontWeight: 600 }}>{profile.xp}</td>
                <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                  {new Date(profile.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {profiles.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No personnel records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
