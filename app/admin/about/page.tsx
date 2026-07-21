'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AboutAdminPage() {
  const supabase = createClient();
  const [form, setForm] = useState({ vision: '', mission: '', goals: '', services: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase
      .from('about_content')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) setForm(data);
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    await supabase.from('about_content').update({ ...form, updated_by: user?.id, updated_at: new Date().toISOString() }).eq('id', 1);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">التعريف بالرعاية الصيدلانية</h1>

      <form onSubmit={handleSubmit} className="card p-6 space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium text-primary-800 mb-1">الرؤية</label>
          <textarea
            value={form.vision}
            onChange={(e) => setForm({ ...form, vision: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-primary-200 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-800 mb-1">الرسالة</label>
          <textarea
            value={form.mission}
            onChange={(e) => setForm({ ...form, mission: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-primary-200 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-800 mb-1">الأهداف</label>
          <textarea
            value={form.goals}
            onChange={(e) => setForm({ ...form, goals: e.target.value })}
            rows={4}
            className="w-full rounded-lg border border-primary-200 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-800 mb-1">الخدمات المقدمة</label>
          <textarea
            value={form.services}
            onChange={(e) => setForm({ ...form, services: e.target.value })}
            rows={4}
            className="w-full rounded-lg border border-primary-200 px-3 py-2"
          />
        </div>

        <button type="submit" className="btn-primary">
          حفظ التغييرات
        </button>
        {saved && <p className="text-green-600 text-sm">تم الحفظ بنجاح.</p>}
      </form>
    </div>
  );
}
