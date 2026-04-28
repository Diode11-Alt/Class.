import PhaseForm from '@/components/admin/PhaseForm';
import Link from 'next/link';

export default function NewPhasePage() {
  return (
    <div className="view">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h1>Create New Phase</h1>
          <p>Initialize a new curriculum category.</p>
        </div>
        <Link href="/admin/curriculum" className="secondary-button" style={{ display: 'flex', alignItems: 'center' }}>
          Back to Curriculum
        </Link>
      </div>
      <PhaseForm />
    </div>
  );
}
