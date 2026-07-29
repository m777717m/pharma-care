'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AboutAdminPage() {
  const supabase = createClient();
  const [form, setForm] = useState({ vision: '', mission: '', goals: '', services: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase.from('about_content').select('*').eq('id', 1).single().then(({ data }) => { if (data) setForm(data); });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from('about_content').update({ ...form, updated_by: user?.id, updated_at: new Date().toISOString() }).eq('id', 1);
    setSaved(true); setTimeout(() => setSaved(false), 2500);
  }

  const fields: { key: keyof typeof form; label: string; icon: string; rows: number }[] = [
    { key: 'vision', label: 'الرؤية', icon: '🔭', rows: 3 },
    { key: 'mission', label: 'الرسالة', icon: '🎯', rows: 3 },
    { key: 'goals', label: 'الأهداف', icon: '📈', rows: 4 },
    { key: 'services', label: 'الخدمات المقدمة', icon: '💊', rows: 4 },
  ];

  return (
    <div>
      <h1 className="admin-title"><span>ℹ️</span> التعريف بالرعاية الصيدلانية</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-5 max-w-2xl">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="admin-label flex items-center gap-1.5"><span>{f.icon}</span> {f.label}</label>
            <textarea value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} rows={f.rows} className="admin-input" />
          </div>
        ))}
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">حفظ التغييرات</button>
          {saved && <span className="text-emerald-600 text-sm font-medium">✓ تم الحفظ بنجاح</span>}
        </div>
      </form>
    </div>
  );
}
