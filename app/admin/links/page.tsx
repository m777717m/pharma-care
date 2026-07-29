'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import ReorderableList from '@/components/ReorderableList';

type LinkItem = { id: string; title: string; url: string; description: string | null; sort_order: number };

export default function LinksAdminPage() {
  const supabase = createClient();
  const [items, setItems] = useState<LinkItem[]>([]);
  const [form, setForm] = useState({ title: '', url: '', description: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function load() { const { data } = await supabase.from('useful_links').select('*').order('sort_order'); setItems(data ?? []); }
  useEffect(() => { load(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId) { await supabase.from('useful_links').update(form).eq('id', editingId); }
    else { const { data: { user } } = await supabase.auth.getUser(); await supabase.from('useful_links').insert({ ...form, sort_order: items.length, created_by: user?.id }); }
    resetForm(); load();
  }
  function resetForm() { setForm({ title: '', url: '', description: '' }); setEditingId(null); setShowForm(false); }
  function startEdit(l: LinkItem) { setEditingId(l.id); setForm({ title: l.title, url: l.url, description: l.description ?? '' }); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  async function handleDelete(id: string) { if (!confirm('حذف هذا الرابط؟')) return; await supabase.from('useful_links').delete().eq('id', id); load(); }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="admin-title mb-0"><span>🔗</span> الروابط المفيدة</h1>
        {!showForm && <button onClick={() => setShowForm(true)} className="btn-primary text-sm">+ إضافة رابط</button>}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 space-y-3 mb-8">
          <h2 className="font-bold text-primary-800">{editingId ? 'تعديل رابط' : 'إضافة رابط جديد'}</h2>
          <div><label className="admin-label">العنوان</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="admin-input" /></div>
          <div><label className="admin-label">الرابط</label><input required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="admin-input" dir="ltr" placeholder="https://..." /></div>
          <div><label className="admin-label">وصف مختصر</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="admin-input" rows={2} /></div>
          <div className="flex gap-2"><button type="submit" className="btn-primary">{editingId ? 'حفظ التعديل' : 'إضافة'}</button><button type="button" className="btn-outline" onClick={resetForm}>إلغاء</button></div>
        </form>
      )}

      {items.length > 1 && <p className="text-xs text-primary-500 mb-3">اسحب لإعادة الترتيب (أو استخدم الأسهم على الجوال)</p>}

      {items.length === 0 ? (
        <div className="card p-10 text-center text-primary-400"><p className="text-4xl mb-3">🔗</p><p>لا توجد روابط. أضف أول رابط.</p></div>
      ) : (
        <ReorderableList items={items} table="useful_links" onReordered={setItems}
          renderItem={(l) => (
            <div className="card p-3 flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">↗</span>
              <div className="flex-1 min-w-0"><p className="font-bold text-primary-900 text-sm truncate">{l.title}</p><p className="text-xs text-slate-400 truncate" dir="ltr">{l.url}</p></div>
              <div className="flex gap-1.5 shrink-0">
                <button onClick={() => startEdit(l)} className="w-9 h-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center hover:bg-primary-100" aria-label="تعديل"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                <button onClick={() => handleDelete(l.id)} className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100" aria-label="حذف"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
              </div>
            </div>
          )} />
      )}
    </div>
  );
}
