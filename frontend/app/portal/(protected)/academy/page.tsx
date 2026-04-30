// app/portal/(protected)/academy/page.tsx
import { getCurriculum, getUserProgress } from '@/lib/data';
import { getSession } from '@/lib/club-auth';
import { redirect } from 'next/navigation';
import DashboardContent from '@/components/DashboardContent';
import { GraduationCap } from 'lucide-react';

export default async function AcademyPage() {
  const session = await getSession();
  if (!session) redirect('/portal/login');

  const userId = session.user.id;
  const curriculum = await getCurriculum();
  const progress = await getUserProgress(userId);

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-accent" />
            Academy
          </h1>
          <p className="text-muted-foreground mt-1">Master cybersecurity through our structured curriculum.</p>
        </div>
      </div>

      <div className="bg-card rounded-sm border border-border shadow-sm p-6 md:p-8">
        <DashboardContent curriculum={curriculum} progress={progress} />
      </div>
    </div>
  );
}
