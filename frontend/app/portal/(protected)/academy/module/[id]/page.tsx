// app/portal/(protected)/academy/module/[id]/page.tsx
import { getCurriculum, getModuleData, getUserProgress } from '@/lib/data';
import { getSession } from '@/lib/club-auth';
import { redirect } from 'next/navigation';
import ModuleQuestions from '@/components/ModuleQuestions';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const session = await getSession();
  if (!session) redirect('/portal/login');

  const userId = session.user.id;
  const progress = await getUserProgress(userId);
  const moduleData = await getModuleData(id);

  if (!moduleData) {
    return (
      <div className="space-y-6">
        <Link href="/portal/academy" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
          <ChevronLeft className="h-4 w-4" /> Back to Academy
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Module not found</h1>
      </div>
    );
  }

  const completedModuleIds = new Set(progress.map(p => p.module_id));
  const isCompleted = completedModuleIds.has(id);

  // Cast JSON fields safely
  const keyPoints = Array.isArray(moduleData.keyPoints) ? moduleData.keyPoints as string[] : [];
  const resources = Array.isArray(moduleData.resources) ? moduleData.resources as any[] : [];
  const questions = Array.isArray(moduleData.questions) ? moduleData.questions as any[] : [];

  return (
    <div className="space-y-8 animate-fade-up">
      <Link href="/portal/academy" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
        <ChevronLeft className="h-4 w-4" /> Back to Academy
      </Link>
      
      <div className="bg-card rounded-sm border border-border shadow-sm overflow-hidden">
        <div className="p-6 md:p-8 border-b border-border bg-muted/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-md bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider border border-accent/20 mb-3">
                Academy Module
              </span>
              <h1 className="text-3xl font-bold text-foreground leading-tight">{moduleData.title}</h1>
              <p className="text-muted-foreground mt-2 max-w-2xl">{moduleData.summary}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="block text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Duration</span>
                <span className="font-semibold text-foreground">⏱ {moduleData.duration}</span>
              </div>
              <div className="h-10 w-px bg-border opacity-20" />
              <div className="text-right">
                <span className="block text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Status</span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  isCompleted ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  {isCompleted ? '✓ Completed' : 'In Progress'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-12">
          {keyPoints.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="h-6 w-1 bg-accent rounded-full" />
                Key Objectives
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {keyPoints.map((kp: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3 p-4 rounded-sm bg-muted border border-border">
                    <div className="h-5 w-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 text-xs font-bold">
                      {idx + 1}
                    </div>
                    <span className="text-foreground text-sm leading-relaxed">{kp}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {moduleData.content && (
            <section>
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="h-6 w-1 bg-accent rounded-full" />
                Briefing
              </h2>
              <div className="prose prose-invert max-w-none text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: moduleData.content }} />
            </section>
          )}

          {resources.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="h-6 w-1 bg-accent rounded-full" />
                Intel & Tools
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {resources.map((res: any, idx: number) => (
                  <a key={idx} href={res.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-4 rounded-sm bg-card border border-border hover:border-accent hover:shadow-[0_0_15px_rgba(0,255,157,0.15)] transition-all">
                    <div className="h-10 w-10 rounded-sm bg-muted flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                      {res.type === 'video' ? '📺' : '📄'}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground truncate group-hover:text-accent transition-colors">{res.name}</span>
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{res.label || res.type}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className="pt-8 border-t border-border">
            <ModuleQuestions 
              moduleId={moduleData.id} 
              questions={questions} 
              isCompleted={isCompleted} 
            />
          </section>
        </div>
      </div>
    </div>
  );
}
