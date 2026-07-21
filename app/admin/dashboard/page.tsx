import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = createClient();

  const [{ count: unreadCount }, { count: videosCount }, { count: imagesCount }, { count: pdfsCount }] =
    await Promise.all([
      supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('is_read', false),
      supabase.from('videos').select('*', { count: 'exact', head: true }),
      supabase.from('gallery_images').select('*', { count: 'exact', head: true }),
      supabase.from('pdf_documents').select('*', { count: 'exact', head: true }),
    ]);

  const stats = [
    { label: 'رسائل غير مقروءة', value: unreadCount ?? 0 },
    { label: 'الفيديوهات', value: videosCount ?? 0 },
    { label: 'الصور التثقيفية', value: imagesCount ?? 0 },
    { label: 'ملفات PDF', value: pdfsCount ?? 0 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">نظرة عامة</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-3xl font-black text-primary-700">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
