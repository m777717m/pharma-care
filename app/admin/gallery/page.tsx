'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Img = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  download_url: string;
};

export default function GalleryAdminPage() {
  const supabase = createClient();
  const [items, setItems] = useState<Img[]>([]);
  const [form, setForm] = useState({ title: '', description: '', image_url: '', download_url: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    const { data } = await supabase.from('gallery_images').select('*').order('sort_order');
    setItems(data ?? []);
  }
  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      image_url: form.image_url,
      download_url: form.download_url || form.image_url,
    };
    if (editingId) {
      await supabase.from('gallery_images').update(payload).eq('id', editingId);
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      await supabase.from('gallery_images').insert({ ...payload, created_by: user?.id });
    }
    setForm({ title: '', description: '', image_url: '', download_url: '' });
    setEditingId(null);
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm('حذف هذه الصورة؟')) return;
    await supabase.from('gallery_images').delete().eq('id', id);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">إدارة الصور التثقيفية</h1>

      <form onSubmit={handleSubmit} className="card p-5 space-y-3 mb-8 max-w-xl">
        <h2 className="font-semibold text-primary-700">{editingId ? 'تعديل صورة' : 'إضافة صورة جديدة'}</h2>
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
          placeholder="رابط الصورة (Storage أو خارجي)"
          required
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <input
          placeholder="رابط التحميل المباشر (اختياري، افتراضياً نفس رابط الصورة)"
          value={form.download_url}
          onChange={(e) => setForm({ ...form, download_url: e.target.value })}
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
                setForm({ title: '', description: '', image_url: '', download_url: '' });
              }}
            >
              إلغاء
            </button>
          )}
        </div>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((img) => (
          <div key={img.id} className="card p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.image_url} alt={img.title} className="rounded-lg mb-2 w-full h-32 object-cover" />
            <p className="font-semibold text-primary-800">{img.title}</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => {
                  setEditingId(img.id);
                  setForm({
                    title: img.title,
                    description: img.description ?? '',
                    image_url: img.image_url,
                    download_url: img.download_url,
                  });
                }}
                className="btn-outline text-xs"
              >
                تعديل
              </button>
              <button onClick={() => handleDelete(img.id)} className="text-xs text-red-600 hover:underline">
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
