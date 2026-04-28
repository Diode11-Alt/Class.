import { createClient } from '@supabase/supabase-js';

// Internal Supabase client using Service Role for server-side operations
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function getCurriculum() {
  const { data: phases, error: phasesErr } = await supabase
    .from('phases')
    .select('*')
    .order('order', { ascending: true });

  const { data: modules, error: modulesErr } = await supabase
    .from('modules')
    .select('*')
    .order('order', { ascending: true });

  if (phasesErr || modulesErr) {
    console.error(phasesErr, modulesErr);
    return [];
  }

  // Combine them into a tree
  return phases.map(p => ({
    ...p,
    topics: modules.filter(m => m.phase_id === p.id)
  }));
}

export async function getModuleData(moduleId: string) {
  const { data: moduleData, error: modErr } = await supabase
    .from('modules')
    .select('*')
    .eq('id', moduleId)
    .single();

  const { data: keyPoints } = await supabase
    .from('key_points')
    .select('*')
    .eq('module_id', moduleId)
    .order('order', { ascending: true });

  const { data: resources } = await supabase
    .from('resources')
    .select('*')
    .eq('module_id', moduleId);

  const { data: questions } = await supabase
    .from('questions')
    .select('*')
    .eq('module_id', moduleId);

  if (modErr) {
    return null;
  }

  return {
    ...moduleData,
    keyPoints: keyPoints?.map(kp => kp.text) || [],
    resources: resources || [],
    questions: questions || []
  };
}

export async function getUserProgress(userId: string) {
  const { data, error } = await supabase
    .from('user_progress')
    .select('module_id')
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching progress for userId:', userId, 'Error details:', JSON.stringify(error), error.message, error);
    return [];
  }
  return data.map(d => d.module_id);
}

export async function completeModule(userId: string, moduleId: string) {
  const { error } = await supabase
    .from('user_progress')
    .insert({
      user_id: userId,
      module_id: moduleId
    });

  if (error) {
    // If it violates unique constraint (already completed), it's fine.
    if (error.code !== '23505') {
      throw error;
    }
  }
  return true;
}
