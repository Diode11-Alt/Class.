'use server';

import { getUser, getMember, assertRole } from '@/lib/club-auth';
import { completeModule } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { createAdminSupabaseClient } from '@/lib/supabase/server';

// ─── Academy Actions ──────────────────────────────────────────────────────────

export async function submitModuleProgress(moduleId: string) {
  const user = await getUser();
  if (!user) {
    return { success: false, error: 'Not authenticated' };
  }

  const member = await getMember(user.id);
  if (!member) {
    return { success: false, error: 'Member profile not found' };
  }

  try {
    await completeModule(member.id, moduleId);
    revalidatePath('/');
    revalidatePath(`/portal/academy/module/${moduleId}`);
    return { success: true };
  } catch (error: any) {
    console.error('Failed to complete module:', error);
    return { success: false, error: error.message };
  }
}

// ─── Admin Actions ────────────────────────────────────────────────────────────

async function verifyAdmin() {
  const member = await assertRole('admin');
  return member;
}

export async function adminCreatePhaseAction(data: {
  title: string;
  description?: string;
  order_index?: number;
}) {
  await verifyAdmin();
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase.from('academy_phases' as any).insert({
    title: data.title,
    description: data.description || '',
    order_index: data.order_index || 0,
  });

  if (error) throw new Error(error.message);
  revalidatePath('/admin/curriculum');
  revalidatePath('/portal/academy');
}

export async function adminUpdatePhaseAction(id: string, data: {
  title?: string;
  description?: string;
  order_index?: number;
  is_active?: boolean;
}) {
  await verifyAdmin();
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase
    .from('academy_phases' as any)
    .update(data)
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/curriculum');
  revalidatePath('/portal/academy');
}

export async function adminDeletePhaseAction(id: string) {
  await verifyAdmin();
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase
    .from('academy_phases' as any)
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/curriculum');
  revalidatePath('/portal/academy');
}

export async function adminCreateModuleAction(data: {
  phase_id: string;
  title: string;
  description?: string;
  content?: string;
  order_index?: number;
  points?: number;
  video_url?: string;
}) {
  await verifyAdmin();
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase.from('academy_modules' as any).insert({
    phase_id: data.phase_id,
    title: data.title,
    description: data.description || '',
    content: data.content || '',
    order_index: data.order_index || 0,
    points: data.points || 10,
    video_url: data.video_url || null,
  });

  if (error) throw new Error(error.message);
  revalidatePath('/admin/curriculum');
  revalidatePath('/portal/academy');
}

export async function adminUpdateModuleAction(id: string, data: {
  title?: string;
  description?: string;
  summary?: string;
  content?: string;
  duration?: string;
  order_index?: number;
  points?: number;
  video_url?: string;
  is_active?: boolean;
  resources?: any;
  questions?: any;
  keyPoints?: any;
  [key: string]: any;
}) {
  await verifyAdmin();
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase
    .from('academy_modules' as any)
    .update(data)
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/curriculum');
  revalidatePath(`/portal/academy/module/${id}`);
}

export async function adminDeleteModuleAction(id: string) {
  await verifyAdmin();
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase
    .from('academy_modules' as any)
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/curriculum');
  revalidatePath('/portal/academy');
}
