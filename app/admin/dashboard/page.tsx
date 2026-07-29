import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createClient();

  const [
    { count: unreadCount },
    { count: messagesCount },
    { count: videosCount },
    { count: imagesCount },
    { count: pdfsCount },
    { count: linksCount },
  ] = await Promise.all([
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('is_read', false),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
    supabase.from('videos').select('*', { count: 'exact', head: true }),
    supabase.from('gallery_images').select('*', { count: 'exact', head: true }),
    supabase.from('pdf_documents').select('*', { count: 'exact', head: true }),
    supabase.from('useful_links').select('*', { count: 'exact', head: true }),
  ]);

  const stats = [
    { label: 'رسائل غير مقروءة', value: unreadCount ?? 0, href: '/admin/messages', from: 'from-amber-400', to: 'to-orange-500', icon: '📬', highlight: (unreadCount ?? 0) > 0 },
    { label: 'إجمالي الرسائل', value: messagesCount ?? 0, href: '/admin/messages', from: 'from-primary-400', to: 'to-primary-600', icon: '✉️' },
    { label: 'الفيديوهات', value: videosCount ?? 0, href: '/admin/videos', from: 'from-rose-400', to: 'to-red-500', icon: '🎬' },
    { label: 'الصور التثقيفية', value: imagesCount ?? 0, href: '/admin/gallery', from: 'from-emerald-400', to: 'to-teal-500', icon: '🖼' },
    { label: 'ملفات PDF', value: pdfsCount ?? 0, href: '/admin/pdfs', from: 'from-violet-400', to: 'to-purple-500', icon: '📄' },
    { label: 'الروابط المفيدة', value: linksCount ?? 0, href: '/admin/links', from: 'from-sky-400', to: 'to-cyan-500', icon: '🔗' },
  ];

  return (
    <div>
      <h1 className="admin-title">
        <span>👋</span> نظرة عامة
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`relative overflow-hidden rounded-2xl p-5 text-white shadow-soft hover:shadow-lift hover:-translate-y-0.5 transition-all bg-gradient-to-br ${s.from} ${s.to}`}
          >
            <div className="absolute -top-4 -left-4 text-5xl opacity-20">{s.icon}</div>
            <div className="relative">
              <p className="text-3xl sm:text-4xl font-black">{s.value}</p>
              <p className="text-sm font-medium opacity-90 mt-1">{s.label}</p>
            </div>
            {s.highlight && (
              <span className="absolute top-3 left-3 w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
            )}
          </Link>
        ))}
      </div>

      <div className="mt-8 card p-6">
        <h2 className="font-bold text-primary-900 mb-2">أهلاً بك في لوحة التحكم</h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          من القائمة الجانبية يمكنك إدارة جميع أقسام الموقع: إضافة وتعديل المحتوى، الاطلاع على رسائل الزوار،
          والتحكم في ترتيب عرض العناصر. لإعادة ترتيب أي محتوى، اسحب العنصر لمكانه على الحاسب، أو استخدم أزرار
          الأسهم على الجوال.
        </p>
      </div>
    </div>
  );
}
