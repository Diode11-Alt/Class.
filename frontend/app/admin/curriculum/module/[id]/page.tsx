import ModuleForm from '@/components/admin/ModuleForm';
import { getModuleData } from '@/lib/data';
import Link from 'next/link';

export default async function EditModulePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const moduleData = await getModuleData(params.id);

  if (!moduleData) {
    return <div>Module not found</div>;
  }

  // Format related data for the form state
  // getModuleData already formats keyPoints as an array of strings, but our form expects { text: string } objects
  // Actually, wait, getModuleData formats it as strings! Let's format it for the form.
  const initialData = {
    ...moduleData,
    keyPoints: (Array.isArray(moduleData.keyPoints) ? moduleData.keyPoints : []).map((text: any) => ({ text: typeof text === 'string' ? text : '' })),
    resources: Array.isArray(moduleData.resources) ? moduleData.resources : [],
    questions: Array.isArray(moduleData.questions) ? moduleData.questions : [],
  };

  return (
    <div className="view">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Edit Module: {moduleData.title}</h1>
          <p>Modify objectives, intel, and interactive challenges.</p>
        </div>
        <Link href="/admin/curriculum" className="secondary-button" style={{ display: 'flex', alignItems: 'center' }}>
          &larr; Back to Curriculum
        </Link>
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <ModuleForm initialData={initialData} />
      </div>
    </div>
  );
}
