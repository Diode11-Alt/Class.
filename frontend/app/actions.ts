'use server';

import { completeModule } from '@/lib/data';
import { verifyToken } from '@/lib/firebaseAdmin';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function submitModuleProgress(moduleId: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    return { success: false, error: 'Not authenticated' };
  }

  const userRecord = await verifyToken(token);
  if (!userRecord) {
    return { success: false, error: 'Invalid token' };
  }

  try {
    await completeModule(userRecord.uid, moduleId);
    revalidatePath('/');
    revalidatePath(`/module/${moduleId}`);
    return { success: true };
  } catch (error: any) {
    console.error('Failed to complete module:', error);
    return { success: false, error: error.message };
  }
}

// --- Admin Actions ---
import { getUserRole, createPhase, updatePhase, deletePhase, createModule, updateModule, deleteModule } from '@/lib/adminData';

async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) throw new Error('Not authenticated');
  const userRecord = await verifyToken(token);
  if (!userRecord) throw new Error('Invalid token');
  const role = await getUserRole(userRecord.uid);
  if (role !== 'admin') throw new Error('Unauthorized');
  return true;
}

export async function adminCreatePhaseAction(data: any) {
  await verifyAdmin();
  await createPhase(data);
  revalidatePath('/admin/curriculum');
  revalidatePath('/');
}

export async function adminUpdatePhaseAction(id: string, data: any) {
  await verifyAdmin();
  await updatePhase(id, data);
  revalidatePath('/admin/curriculum');
  revalidatePath('/');
}

export async function adminDeletePhaseAction(id: string) {
  await verifyAdmin();
  await deletePhase(id);
  revalidatePath('/admin/curriculum');
  revalidatePath('/');
}

export async function adminCreateModuleAction(data: any) {
  await verifyAdmin();
  await createModule(data);
  revalidatePath('/admin/curriculum');
  revalidatePath('/');
}

export async function adminUpdateModuleAction(id: string, moduleData: any, relatedData?: { keyPoints: any[], resources: any[], questions: any[] }) {
  await verifyAdmin();
  await updateModule(id, moduleData);
  
  if (relatedData) {
    // We would import supabase client to perform complex relational updates
    // For simplicity, we can do it via a specialized function in adminData.ts
    // Let's assume we create syncModuleRelations in adminData.ts
    const { syncModuleRelations } = await import('@/lib/adminData');
    await syncModuleRelations(id, relatedData);
  }

  revalidatePath('/admin/curriculum');
  revalidatePath(`/admin/curriculum/module/${id}`);
  revalidatePath(`/module/${id}`);
}

export async function adminDeleteModuleAction(id: string) {
  await verifyAdmin();
  await deleteModule(id);
  revalidatePath('/admin/curriculum');
  revalidatePath('/');
}
