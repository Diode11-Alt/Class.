import PhaseForm from '@/components/admin/PhaseForm';
import { getPhaseById } from '@/lib/adminData';
import Link from 'next/link';

export default async function EditPhasePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const phase = await getPhaseById(params.id);

  return (
    <div className="view">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h1>Edit Phase: {phase.title}</h1>
          <p>Modify existing curriculum category.</p>
        </div>
        <Link href="/admin/curriculum" className="secondary-button" style={{ display: 'flex', alignItems: 'center' }}>
          Back to Curriculum
        </Link>
      </div>
      <PhaseForm initialData={phase} />
    </div>
  );
}
