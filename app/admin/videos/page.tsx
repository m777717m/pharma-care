'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import ReorderableList from '@/components/ReorderableList';

type Video = {
  id: string;
  youtube_url: string;
  youtube_id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  sort_order: number;
};

function extractYoutubeId(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}

export default function VideosAdminPage() {
  const supabase = createClient();
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ youtube_url: '', title: '', description: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('videos').select('*').order('sort_order');
    setVideos(data ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const youtube_id = extractYoutubeId(form.youtube_url);
    if (!youtube_id) { alert('رابط يوتيوب غير صالح'); return; }
    const thumbnail_url = `https://i.ytimg.com/vi/${youtube_id}/hqdefault.jpg`;

    if (editingId) {
      await supabase.from('videos').update({ youtube_url: form.youtube_url, youtube_id, title: form.title, description: form.description, thumbnail_url }).eq('id', editingId);
    } else {
      const { data: { user } } = await supabase.auth.getUser();
      const nextOrder = videos.length;
      await supabase.from('videos').insert({ youtube_url: form.youtube_url, youtube_id, title: form.title, description: form.description, thumbnail_url, sort_order: nextOrder, created_by: user?.id });
    }
    resetForm();
    load();
  }

  function resetForm() {
    setForm({ youtube_url: '', title: '', description: '' });
    setEditingId(null);
    setShowForm(false);
  }

  function startEdit(v: Video) {
    setEditingId(v.id);
    setForm({ youtube_url: v.youtube_url, title: v.title, description: v.description ?? '' });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا الفيديو؟')) return;
    await supabase.from('videos').delete().eq('id', id);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="admin-title mb-0"><span>🎬</span> إدارة الفيديوهات</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary text-sm">+ إضافة فيديو</button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 space-y-3 mb-8">
          <h2 className="font-bold text-primary-800">{editingId ? 'تعديل فيديو' : 'إضافة فيديو جديد'}</h2>
          <div><label className="admin-label">رابط يوتيوب</label>
            <input placeholder="https://youtube.com/watch?v=..." required value={form.youtube_url} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} className="admin-input" dir="ltr" /></div>
          <div><label className="admin-label">العنوان</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="admin-input" /></div>
          <div><label className="admin-label">الوصف</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="admin-input" rows={2} /></div>
          <div className="flex gap-2">
            <button type="submit" className="btn-primary">{editingId ? 'حفظ التعديل' : 'إضافة'}</button>
            <button type="button" className="btn-outline" onClick={resetForm}>إلغاء</button>
          </div>
        </form>
      )}

      {videos.length > 1 && (
        <p className="text-xs text-primary-500 mb-3 flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></svg>
          اسحب لإعادة الترتيب (أو استخدم الأسهم على الجوال)
        </p>
      )}

      {loading ? (
        <p className="text-primary-400">جاري التحميل...</p>
      ) : videos.length === 0 ? (
        <div className="card p-10 text-center text-primary-400"><p className="text-4xl mb-3">🎥</p><p>لا توجد فيديوهات. أضف أول فيديو.</p></div>
      ) : (
        <ReorderableList items={videos} table="videos" onReordered={setVideos}
          renderItem={(v) => (
            <div className="card p-3 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {v.thumbnail_url && <img src={v.thumbnail_url} alt="" className="w-20 h-14 rounded-lg object-cover shrink-0" />}
              <p className="flex-1 min-w-0 font-bold text-primary-900 text-sm truncate">{v.title}</p>
              <div className="flex gap-1.5 shrink-0">
                <button onClick={() => startEdit(v)} className="w-9 h-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center hover:bg-primary-100" aria-label="تعديل">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button onClick={() => handleDelete(v.id)} className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100" aria-label="حذف">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </div>
          )} />
      )}
    </div>
  );
}
