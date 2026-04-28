import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function getUserRole(userId: string): Promise<string> {
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('user_id', userId)
    .single();

  if (error || !data) {
    return 'user'; // default role
  }
  return data.role;
}

export async function getAdminStats() {
  const { count: usersCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  const { count: modulesCount } = await supabase
    .from('modules')
    .select('*', { count: 'exact', head: true });

  const { count: completionsCount } = await supabase
    .from('user_progress')
    .select('*', { count: 'exact', head: true });

  return {
    totalUsers: usersCount || 0,
    totalModules: modulesCount || 0,
    totalCompletions: completionsCount || 0,
  };
}

export async function getAllProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) return [];
  
  // also fetch progress counts
  const profilesWithStats = await Promise.all(data.map(async (profile) => {
    const { count } = await supabase
      .from('user_progress')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', profile.user_id);
      
    return {
      ...profile,
      completedModules: count || 0,
      xp: (count || 0) * 10
    };
  }));

  return profilesWithStats;
}

// Curriculum CRUD
export async function createPhase(data: any) {
  const { error } = await supabase.from('phases').insert([data]);
  if (error) throw error;
}

export async function updatePhase(id: string, data: any) {
  const { error } = await supabase.from('phases').update(data).eq('id', id);
  if (error) throw error;
}

export async function deletePhase(id: string) {
  const { error } = await supabase.from('phases').delete().eq('id', id);
  if (error) throw error;
}

export async function createModule(data: any) {
  const { error } = await supabase.from('modules').insert([data]);
  if (error) throw error;
}

export async function updateModule(id: string, data: any) {
  const { error } = await supabase.from('modules').update(data).eq('id', id);
  if (error) throw error;
}

export async function deleteModule(id: string) {
  const { error } = await supabase.from('modules').delete().eq('id', id);
  if (error) throw error;
}

export async function getPhaseById(id: string) {
  const { data, error } = await supabase.from('phases').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function getModuleById(id: string) {
  const { data, error } = await supabase.from('modules').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function syncModuleRelations(moduleId: string, relatedData: { keyPoints: any[], resources: any[], questions: any[] }) {
  // 1. Key Points
  await supabase.from('key_points').delete().eq('module_id', moduleId);
  if (relatedData.keyPoints.length > 0) {
    const kpData = relatedData.keyPoints.map((kp, idx) => ({ module_id: moduleId, text: kp.text, order: idx }));
    await supabase.from('key_points').insert(kpData);
  }

  // 2. Resources
  await supabase.from('resources').delete().eq('module_id', moduleId);
  if (relatedData.resources.length > 0) {
    const resData = relatedData.resources.map(r => ({ module_id: moduleId, name: r.name, url: r.url, type: r.type, label: r.label }));
    await supabase.from('resources').insert(resData);
  }

  // 3. Questions
  await supabase.from('questions').delete().eq('module_id', moduleId);
  if (relatedData.questions.length > 0) {
    const qData = relatedData.questions.map(q => ({
      id: q.id || crypto.randomUUID(),
      module_id: moduleId,
      text: q.text,
      answer: q.answer,
      hint: q.hint,
      xp: parseInt(q.xp, 10) || 50
    }));
    await supabase.from('questions').insert(qData);
  }
}

