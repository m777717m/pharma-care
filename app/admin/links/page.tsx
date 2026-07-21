'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type LinkItem = { id: string; title: string; url: string; description: string | null };

export default function LinksAdminPage() {
  const supabase = createClient();
  const [items, setItems] = useState<LinkItem[]>([]);
  const [form, setForm] = useState({ title: '', url: '', description: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    const { data } = await supabase.from('useful_links').select('*').order('sort_order');
    setItems(data ?? []);
  }
  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId) {
      await supabase.from('useful_links').update(form).eq('id', editingId);
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      await supabase.from('useful_links').insert({ ...form, created_by: user?.id });
    }
    setForm({ title: '', url: '', description: '' });
    setEditingId(null);
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm('حذف هذا الرابط؟')) return;
    await supabase.from('useful_links').delete().eq('id', id);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">إدارة الروابط المفيدة</h1>

      <form onSubmit={handleSubmit} className="card p-5 space-y-3 mb-8 max-w-xl">
        <h2 className="font-semibold text-primary-700">{editingId ? 'تعديل رابط' : 'إضافة رابط جديد'}</h2>
        <input
          placeholder="العنوان"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <input
          placeholder="الرابط (https://...)"
          required
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <textarea
          placeholder="وصف مختصر"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <div className="flex gap-2">
          <button type="submit" className="btn-primary">
            {editingId ? 'حفظ التعديل' : 'إضافة'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setEditingId(null);
                setForm({ title: '', url: '', description: '' });
              }}
            >
              إلغاء
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {items.map((l) => (
          <div key={l.id} className="card p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-primary-800">{l.title}</p>
              <p className="text-xs text-gray-500">{l.url}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => {
                  setEditingId(l.id);
                  setForm({ title: l.title, url: l.url, description: l.description ?? '' });
                }}
                className="btn-outline text-xs"
              >
                تعديل
              </button>
              <button onClick={() => handleDelete(l.id)} className="text-xs text-red-600 hover:underline">
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
