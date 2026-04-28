const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Initialize Supabase with Service Role Key to bypass RLS
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing Supabase URL or Service Role Key in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Helper to read and eval the old JS files
function loadOldData() {
  let curriculumContent = fs.readFileSync(path.resolve(__dirname, '../old/curriculum.js'), 'utf-8');
  let questionsContent = fs.readFileSync(path.resolve(__dirname, '../old/questions.js'), 'utf-8');
  
  // Replace 'const' with nothing so it assigns to our variables, or just return them
  curriculumContent = curriculumContent.replace('const curriculum =', 'return');
  questionsContent = questionsContent.replace('const questionsBank =', 'return');
  
  const curriculum = new Function(curriculumContent)();
  const questionsBank = new Function(questionsContent)();
  
  return { curriculum, questionsBank };
}

async function seed() {
  console.log("Loading legacy data...");
  const { curriculum, questionsBank } = loadOldData();

  console.log("Starting Supabase seed...");

  for (let phaseIndex = 0; phaseIndex < curriculum.phases.length; phaseIndex++) {
    const phase = curriculum.phases[phaseIndex];
    console.log(`\nInserting Phase: ${phase.title}`);

    // Insert Phase
    const { error: phaseErr } = await supabase.from('phases').upsert({
      id: phase.id,
      title: phase.title,
      subtitle: phase.subtitle,
      icon: phase.icon,
      difficulty: phase.difficulty,
      color: phase.color,
      available: phase.available,
      order: phaseIndex
    });
    if (phaseErr) throw phaseErr;

    for (let moduleIndex = 0; moduleIndex < phase.topics.length; moduleIndex++) {
      const mod = phase.topics[moduleIndex];
      console.log(`  Inserting Module: ${mod.title}`);

      // Insert Module
      const { error: modErr } = await supabase.from('modules').upsert({
        id: mod.id,
        phase_id: phase.id,
        title: mod.title,
        duration: mod.duration,
        summary: mod.summary,
        content: mod.content || null,
        order: moduleIndex
      });
      if (modErr) throw modErr;

      // Insert Key Points
      if (mod.keyPoints && mod.keyPoints.length > 0) {
        const { error: kpErr } = await supabase.from('key_points').delete().eq('module_id', mod.id);
        if (kpErr) throw kpErr;
        
        const keyPointsToInsert = mod.keyPoints.map((kp, idx) => ({
          module_id: mod.id,
          text: kp,
          order: idx
        }));
        const { error: kpInsertErr } = await supabase.from('key_points').insert(keyPointsToInsert);
        if (kpInsertErr) throw kpInsertErr;
      }

      // Insert Resources
      if (mod.resources && mod.resources.length > 0) {
        const { error: resErr } = await supabase.from('resources').delete().eq('module_id', mod.id);
        if (resErr) throw resErr;
        
        const resourcesToInsert = mod.resources.map(res => ({
          module_id: mod.id,
          name: res.name,
          url: res.url,
          type: res.type,
          label: res.label
        }));
        const { error: resInsertErr } = await supabase.from('resources').insert(resourcesToInsert);
        if (resInsertErr) throw resInsertErr;
      }

      // Insert Questions
      const modQuestions = questionsBank[mod.id];
      if (modQuestions && modQuestions.questions && modQuestions.questions.length > 0) {
        const { error: qErr } = await supabase.from('questions').delete().eq('module_id', mod.id);
        if (qErr) throw qErr;

        const questionsToInsert = modQuestions.questions.map(q => ({
          id: q.id,
          module_id: mod.id,
          text: q.text,
          answer: q.answer,
          hint: q.hint,
          xp: modQuestions.xpPerQuestion
        }));
        const { error: qInsertErr } = await supabase.from('questions').insert(questionsToInsert);
        if (qInsertErr) throw qInsertErr;
      }
    }
  }

  console.log("\n✅ Database seeded successfully!");
}

seed().catch(err => {
  console.error("\n❌ Error seeding database:");
  console.error(err);
});
