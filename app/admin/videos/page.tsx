'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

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

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('videos').select('*').order('sort_order');
    setVideos(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const youtube_id = extractYoutubeId(form.youtube_url);
    if (!youtube_id) {
      alert('رابط يوتيوب غير صالح');
      return;
    }
    const thumbnail_url = `https://i.ytimg.com/vi/${youtube_id}/hqdefault.jpg`;

    if (editingId) {
      await supabase
        .from('videos')
        .update({ youtube_url: form.youtube_url, youtube_id, title: form.title, description: form.description, thumbnail_url })
        .eq('id', editingId);
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      await supabase.from('videos').insert({
        youtube_url: form.youtube_url,
        youtube_id,
        title: form.title,
        description: form.description,
        thumbnail_url,
        created_by: user?.id,
      });
    }

    setForm({ youtube_url: '', title: '', description: '' });
    setEditingId(null);
    load();
  }

  function startEdit(v: Video) {
    setEditingId(v.id);
    setForm({ youtube_url: v.youtube_url, title: v.title, description: v.description ?? '' });
  }

  async function handleDelete(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا الفيديو؟')) return;
    await supabase.from('videos').delete().eq('id', id);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">إدارة الفيديوهات</h1>

      <form onSubmit={handleSubmit} className="card p-5 space-y-3 mb-8 max-w-xl">
        <h2 className="font-semibold text-primary-700">{editingId ? 'تعديل فيديو' : 'إضافة فيديو جديد'}</h2>
        <input
          placeholder="رابط يوتيوب"
          required
          value={form.youtube_url}
          onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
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
                setForm({ youtube_url: '', title: '', description: '' });
              }}
            >
              إلغاء
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p>جاري التحميل...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((v) => (
            <div key={v.id} className="card p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {v.thumbnail_url && <img src={v.thumbnail_url} alt={v.title} className="rounded-lg mb-2 w-full" />}
              <p className="font-semibold text-primary-800">{v.title}</p>
              <div className="flex gap-2 mt-3">
                <button onClick={() => startEdit(v)} className="btn-outline text-xs">
                  تعديل
                </button>
                <button onClick={() => handleDelete(v.id)} className="text-xs text-red-600 hover:underline">
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
