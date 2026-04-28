'use client';

import { useState } from 'react';
import { adminCreatePhaseAction, adminUpdatePhaseAction } from '@/app/actions';
import { useRouter } from 'next/navigation';

export default function PhaseForm({ initialData }: { initialData?: any }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      id: formData.get('id') as string,
      title: formData.get('title') as string,
      subtitle: formData.get('subtitle') as string,
      icon: formData.get('icon') as string,
      difficulty: formData.get('difficulty') as string,
      color: formData.get('color') as string,
      order: parseInt(formData.get('order') as string, 10),
      available: formData.get('available') === 'on'
    };

    try {
      if (initialData) {
        await adminUpdatePhaseAction(initialData.id, data);
      } else {
        await adminCreatePhaseAction(data);
      }
      router.push('/admin/curriculum');
    } catch (err) {
      console.error(err);
      alert('Failed to save Phase');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="module-section" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label>Phase ID (Unique slug)</label>
        <input name="id" defaultValue={initialData?.id} required style={{ padding: '0.5rem' }} disabled={!!initialData} />
      </div>
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Title</label>
          <input name="title" defaultValue={initialData?.title} required style={{ padding: '0.5rem' }} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Subtitle</label>
          <input name="subtitle" defaultValue={initialData?.subtitle} required style={{ padding: '0.5rem' }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Icon (Emoji)</label>
          <input name="icon" defaultValue={initialData?.icon} style={{ padding: '0.5rem' }} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Difficulty</label>
          <input name="difficulty" defaultValue={initialData?.difficulty} style={{ padding: '0.5rem' }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>CSS Color Variable (e.g. var(--red))</label>
          <input name="color" defaultValue={initialData?.color} style={{ padding: '0.5rem' }} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Order (integer)</label>
          <input type="number" name="order" defaultValue={initialData?.order || 1} required style={{ padding: '0.5rem' }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <input type="checkbox" name="available" id="available" defaultChecked={initialData?.available ?? true} />
        <label htmlFor="available">Available to Users</label>
      </div>

      <button type="submit" disabled={loading} className="primary-button" style={{ marginTop: '1rem' }}>
        {loading ? 'Saving...' : 'Save Phase'}
      </button>
    </form>
  );
}
