import PhaseForm from '@/components/admin/PhaseForm';
import { createAdminSupabaseClient } from '@/lib/supabase/server';
import { assertRole } from '@/lib/club-auth';
import Link from 'next/link';

async function getPhaseById(id: string) {
  await assertRole('admin');
  const supabase = createAdminSupabaseClient();
  const { data } = await supabase
    .from('academy_phases')
    .select('*')
    .eq('id', id)
    .single();
  return data;
}

export default async function EditPhasePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const phase = await getPhaseById(params.id) as any;
  if (!phase) return <div>Phase not found</div>;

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
