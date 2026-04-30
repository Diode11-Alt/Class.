import { getCurriculum } from '@/lib/data';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminCurriculumPage() {
  const phases = await getCurriculum();

  return (
    <div className="view">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Curriculum Manager</h1>
          <p>Modify phases, modules, and challenge intel.</p>
        </div>
        <Link href="/admin/curriculum/phase/new" className="primary-button" style={{ backgroundColor: 'var(--red)', borderColor: 'var(--red)' }}>
          + New Phase
        </Link>
      </div>

      <div className="progress-list" style={{ marginTop: '2rem' }}>
        {phases.map((phase: any, index: number) => (
          <div key={phase.id} className="phase-section">
            <div className="phase-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="phase-title">
                Phase {index + 1}: {phase.title}
              </div>
              <div>
                <Link href={`/admin/curriculum/phase/${phase.id}`} className="secondary-button" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem', marginRight: '0.5rem' }}>Edit Phase</Link>
              </div>
            </div>
            
            <div className="module-grid">
              {phase.topics?.map((module: any) => (
                <div key={module.id} className={`module-card unlocked`} style={{ position: 'relative' }}>
                  <div className="module-header">
                    <span className="module-category">{module.category || 'General'}</span>
                  </div>
                  <h3 className="module-title">{module.title}</h3>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <Link href={`/admin/curriculum/module/${module.id}`} className="primary-button" style={{ width: '100%', padding: '0.5rem', fontSize: '0.875rem', textAlign: 'center' }}>Edit Module</Link>
                  </div>
                </div>
              ))}
              <Link href={`/admin/curriculum/module/new?phase_id=${phase.id}`} className="module-card locked" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '150px', cursor: 'pointer', borderStyle: 'dashed', textDecoration: 'none' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>+ Add Module</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
