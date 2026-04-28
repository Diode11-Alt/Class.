import { getCurriculum, getModuleData, getUserProgress } from '@/lib/data';
import { verifyToken } from '@/lib/firebaseAdmin';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import ModuleQuestions from '@/components/ModuleQuestions';
import Link from 'next/link';

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const userRecord = await verifyToken(token);
  if (!userRecord) {
    redirect('/login');
  }

  const userId = userRecord.uid;
  const curriculum = await getCurriculum();
  const progress = await getUserProgress(userId);

  const moduleData = await getModuleData(id);

  if (!moduleData) {
    return (
      <div className="app-screen">
        <Sidebar curriculum={curriculum} progress={progress} user={{ name: userRecord.email?.split('@')[0] || 'Operator', xp: progress.length * 10 }} />
        <div className="main-content">
          <h1>Module not found</h1>
        </div>
      </div>
    );
  }

  const isCompleted = progress.includes(id);

  return (
    <div className="app-screen">
      <Sidebar curriculum={curriculum} progress={progress} user={{ name: userRecord.email?.split('@')[0] || 'Operator', xp: progress.length * 10 }} />
      <div className="main-content">
        <div className="view">
          <Link href="/" className="btn-back">← Back to Operations</Link>
          
          <div className="module-header">
            <span className="module-phase-badge">CyberForge Operation</span>
            <h1>{moduleData.title}</h1>
            <p>{moduleData.summary}</p>
            <div className="module-meta">
              <span>⏱ {moduleData.duration}</span>
              <span className={`status-badge ${isCompleted ? 'completed' : 'unlocked'}`}>
                {isCompleted ? 'Completed' : 'In Progress'}
              </span>
            </div>
          </div>

          {moduleData.keyPoints && moduleData.keyPoints.length > 0 && (
            <div className="module-section">
              <h2>Key Objectives</h2>
              <ul className="keypoints-list">
                {moduleData.keyPoints.map((kp: string, idx: number) => (
                  <li key={idx}>{kp}</li>
                ))}
              </ul>
            </div>
          )}

          {moduleData.content && (
            <div className="module-section">
              <h2>Briefing</h2>
              <div className="lesson-content" dangerouslySetInnerHTML={{ __html: moduleData.content }} />
            </div>
          )}

          {moduleData.resources && moduleData.resources.length > 0 && (
            <div className="module-section">
              <h2>Intel & Tools</h2>
              <div className="resources-grid">
                {moduleData.resources.map((res: any, idx: number) => (
                  <a key={idx} href={res.url} target="_blank" rel="noopener noreferrer" className="resource-card">
                    <div className="resource-type-icon">{res.type === 'video' ? '📺' : '📄'}</div>
                    <div className="resource-card-info">
                      <span>{res.name}</span>
                    </div>
                    <span className="resource-label">{res.label || res.type}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <ModuleQuestions 
            moduleId={moduleData.id} 
            questions={moduleData.questions || []} 
            isCompleted={isCompleted} 
          />
        </div>
      </div>
    </div>
  );
}
