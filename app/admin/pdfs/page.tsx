'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Doc = { id: string; title: string; description: string | null; file_url: string };

export default function PdfsAdminPage() {
  const supabase = createClient();
  const [items, setItems] = useState<Doc[]>([]);
  const [form, setForm] = useState({ title: '', description: '', file_url: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    const { data } = await supabase.from('pdf_documents').select('*').order('sort_order');
    setItems(data ?? []);
  }
  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId) {
      await supabase.from('pdf_documents').update(form).eq('id', editingId);
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      await supabase.from('pdf_documents').insert({ ...form, created_by: user?.id });
    }
    setForm({ title: '', description: '', file_url: '' });
    setEditingId(null);
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm('حذف هذا الملف؟')) return;
    await supabase.from('pdf_documents').delete().eq('id', id);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">إدارة ملفات PDF</h1>

      <form onSubmit={handleSubmit} className="card p-5 space-y-3 mb-8 max-w-xl">
        <h2 className="font-semibold text-primary-700">{editingId ? 'تعديل ملف' : 'إضافة ملف جديد'}</h2>
        <input
          placeholder="العنوان"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <textarea
          placeholder="الوصف"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <input
          placeholder="رابط Google Drive أو رابط خارجي"
          required
          value={form.file_url}
          onChange={(e) => setForm({ ...form, file_url: e.target.value })}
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
                setForm({ title: '', description: '', file_url: '' });
              }}
            >
              إلغاء
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {items.map((d) => (
          <div key={d.id} className="card p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-primary-800">{d.title}</p>
              <a href={d.file_url} target="_blank" rel="noreferrer" className="text-xs text-primary-600 hover:underline">
                {d.file_url}
              </a>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => {
                  setEditingId(d.id);
                  setForm({ title: d.title, description: d.description ?? '', file_url: d.file_url });
                }}
                className="btn-outline text-xs"
              >
                تعديل
              </button>
              <button onClick={() => handleDelete(d.id)} className="text-xs text-red-600 hover:underline">
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
