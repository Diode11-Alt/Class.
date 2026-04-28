import ModuleForm from '@/components/admin/ModuleForm';
import Link from 'next/link';

export default async function NewModulePage(props: { searchParams: Promise<{ phase_id?: string }> }) {
  const searchParams = await props.searchParams;
  const phaseId = searchParams.phase_id;

  return (
    <div className="view">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Create New Module</h1>
          <p>Initialize a new interactive lesson.</p>
        </div>
        <Link href="/admin/curriculum" className="secondary-button" style={{ display: 'flex', alignItems: 'center' }}>
          &larr; Back to Curriculum
        </Link>
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <ModuleForm phaseId={phaseId} />
      </div>
    </div>
  );
}
