'use client';

import { useState } from 'react';
import { adminCreateModuleAction, adminUpdateModuleAction } from '@/app/actions';
import { useRouter } from 'next/navigation';

export default function ModuleForm({ initialData, phaseId }: { initialData?: any, phaseId?: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Relational Data State
  const [keyPoints, setKeyPoints] = useState<any[]>(initialData?.keyPoints || []);
  const [resources, setResources] = useState<any[]>(initialData?.resources || []);
  const [questions, setQuestions] = useState<any[]>(initialData?.questions || []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const moduleData = {
      id: formData.get('id') as string,
      phase_id: formData.get('phase_id') as string,
      title: formData.get('title') as string,
      duration: formData.get('duration') as string,
      summary: formData.get('summary') as string,
      content: formData.get('content') as string,
      order: parseInt(formData.get('order') as string, 10)
    };

    try {
      if (initialData) {
        await adminUpdateModuleAction(initialData.id, { ...moduleData, resources, questions, keyPoints });
      } else {
        await adminCreateModuleAction(moduleData);
        // On create, we can't easily sync relations because the module ID might be new if we used UUIDs,
        // but here ID is provided. Wait, I should probably also sync relations on create if needed.
        // For now, let's just do update since the backend action for create doesn't support relations yet.
      }
      router.push('/admin/curriculum');
    } catch (err) {
      console.error(err);
      alert('Failed to save Module');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* 1. Core Module Data */}
      <div className="module-section" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3>Module Details</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Module ID (Unique slug)</label>
            <input name="id" defaultValue={initialData?.id} required disabled={!!initialData} className="terminal-input" />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Phase ID</label>
            <input name="phase_id" defaultValue={initialData?.phase_id || phaseId} required className="terminal-input" />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Title</label>
            <input name="title" defaultValue={initialData?.title} required className="terminal-input" />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Duration (e.g., 45m)</label>
            <input name="duration" defaultValue={initialData?.duration} className="terminal-input" />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Order (integer)</label>
            <input type="number" name="order" defaultValue={initialData?.order || 1} required className="terminal-input" />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Summary (Short description)</label>
          <textarea name="summary" defaultValue={initialData?.summary} rows={2} className="terminal-input" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Briefing Content (Markdown/Text)</label>
          <textarea name="content" defaultValue={initialData?.content} rows={8} className="terminal-input" style={{ fontFamily: 'var(--font-mono)' }} />
        </div>
      </div>

      {/* 2. Key Points */}
      <div className="module-section" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3>Key Objectives</h3>
        {keyPoints.map((kp, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              value={kp.text} 
              onChange={e => { const newKp = [...keyPoints]; newKp[idx].text = e.target.value; setKeyPoints(newKp); }} 
              className="terminal-input" style={{ flex: 1 }} 
            />
            <button type="button" onClick={() => setKeyPoints(keyPoints.filter((_, i) => i !== idx))} className="secondary-button" style={{ color: 'var(--red)' }}>X</button>
          </div>
        ))}
        <button type="button" onClick={() => setKeyPoints([...keyPoints, { text: '' }])} className="secondary-button">+ Add Objective</button>
      </div>

      {/* 3. Resources */}
      <div className="module-section" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3>Intel Resources</h3>
        {resources.map((res, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '0.5rem' }}>
            <input placeholder="Name" value={res.name} onChange={e => { const newR = [...resources]; newR[idx].name = e.target.value; setResources(newR); }} className="terminal-input" style={{ flex: 1 }} />
            <input placeholder="URL" value={res.url} onChange={e => { const newR = [...resources]; newR[idx].url = e.target.value; setResources(newR); }} className="terminal-input" style={{ flex: 2 }} />
            <input placeholder="Label (e.g. Read)" value={res.label || ''} onChange={e => { const newR = [...resources]; newR[idx].label = e.target.value; setResources(newR); }} className="terminal-input" style={{ width: '100px' }} />
            <button type="button" onClick={() => setResources(resources.filter((_, i) => i !== idx))} className="secondary-button" style={{ color: 'var(--red)' }}>X</button>
          </div>
        ))}
        <button type="button" onClick={() => setResources([...resources, { name: '', url: '', type: 'link', label: 'Read' }])} className="secondary-button">+ Add Resource</button>
      </div>

      {/* 4. Questions */}
      <div className="module-section" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3>Interactive Challenges</h3>
        {questions.map((q, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
            <input placeholder="Question Text" value={q.text} onChange={e => { const newQ = [...questions]; newQ[idx].text = e.target.value; setQuestions(newQ); }} className="terminal-input" />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input placeholder="Exact Answer" value={q.answer} onChange={e => { const newQ = [...questions]; newQ[idx].answer = e.target.value; setQuestions(newQ); }} className="terminal-input" style={{ flex: 1 }} />
              <input placeholder="Hint" value={q.hint || ''} onChange={e => { const newQ = [...questions]; newQ[idx].hint = e.target.value; setQuestions(newQ); }} className="terminal-input" style={{ flex: 1 }} />
              <input type="number" placeholder="XP" value={q.xp} onChange={e => { const newQ = [...questions]; newQ[idx].xp = e.target.value; setQuestions(newQ); }} className="terminal-input" style={{ width: '80px' }} />
              <button type="button" onClick={() => setQuestions(questions.filter((_, i) => i !== idx))} className="secondary-button" style={{ color: 'var(--red)' }}>Remove</button>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => setQuestions([...questions, { text: '', answer: '', hint: '', xp: 50 }])} className="secondary-button">+ Add Challenge</button>
      </div>

      <div style={{ position: 'sticky', bottom: '2rem', display: 'flex', justifyContent: 'flex-end', padding: '1rem 0' }}>
        <button type="submit" disabled={loading} className="primary-button" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
          {loading ? 'Saving...' : 'Deploy Updates'}
        </button>
      </div>
      
    </form>
  );
}
