import { getCurriculum, getUserProgress } from '@/lib/data';
import { verifyToken } from '@/lib/firebaseAdmin';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import DashboardContent from '@/components/DashboardContent';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const userRecord = await verifyToken(token);
  // If verification fails, redirect (or if Admin SDK is misconfigured, let's gracefully handle it by redirecting)
  if (!userRecord) {
    // For now, if we don't have Admin SDK set up securely, we'll get null.
    // If you want to bypass strict verification during dev, you can parse the JWT manually,
    // but the robust way is requiring firebase-admin.
    redirect('/login');
  }

  const userId = userRecord.uid;
  const curriculum = await getCurriculum();
  const progress = await getUserProgress(userId);

  return (
    <div className="app-screen">
      <Sidebar curriculum={curriculum} progress={progress} user={{ name: userRecord.email?.split('@')[0] || 'Operator', xp: progress.length * 10 }} />
      <div className="main-content">
        <DashboardContent curriculum={curriculum} progress={progress} />
      </div>
    </div>
  );
}
