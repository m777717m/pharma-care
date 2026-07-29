'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

const icons: Record<string, React.ReactNode> = {
  dashboard: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>
  ),
  messages: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  ),
  videos: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
  ),
  gallery: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
  ),
  pdfs: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
  ),
  links: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
  ),
  about: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
  ),
  admins: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
};

const baseLinks = [
  { href: '/admin/dashboard', label: 'الرئيسية', icon: 'dashboard' },
  { href: '/admin/messages', label: 'الرسائل الواردة', icon: 'messages' },
  { href: '/admin/videos', label: 'الفيديوهات', icon: 'videos' },
  { href: '/admin/gallery', label: 'الصور التثقيفية', icon: 'gallery' },
  { href: '/admin/pdfs', label: 'ملفات PDF', icon: 'pdfs' },
  { href: '/admin/links', label: 'الروابط المفيدة', icon: 'links' },
  { href: '/admin/about', label: 'التعريف بالقسم', icon: 'about' },
];

export default function AdminSidebar({
  adminName,
  isSuperAdmin,
}: {
  adminName: string;
  isSuperAdmin: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [open, setOpen] = useState(false);

  const links = isSuperAdmin
    ? [...baseLinks, { href: '/admin/admins', label: 'إدارة المشرفين', icon: 'admins' }]
    : baseLinks;

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  const currentLabel = links.find((l) => l.href === pathname)?.label ?? 'لوحة التحكم';

  return (
    <>
      {/* شريط علوي - جوال فقط */}
      <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between bg-white border-b border-primary-100 px-4 h-16 shadow-sm">
        <button
          onClick={() => setOpen(true)}
          aria-label="فتح القائمة"
          className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-700 hover:bg-primary-50"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <span className="font-bold text-primary-900">{currentLabel}</span>
        <Image src="/logo.png" alt="" width={40} height={36} className="h-9 w-auto" />
      </div>

      {/* خلفية معتمة عند فتح القائمة على الجوال */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 bg-primary-950/40 backdrop-blur-sm z-40"
        />
      )}

      {/* القائمة الجانبية */}
      <aside
        className={`fixed lg:sticky top-0 right-0 z-50 lg:z-auto h-screen w-72 lg:w-64 bg-white border-l border-primary-100 flex flex-col shrink-0 transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-primary-100 flex items-center gap-3">
          <Image src="/logo.png" alt="تجمع الجوف الصحي" width={48} height={43} className="h-11 w-auto" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-primary-900 text-sm">لوحة التحكم</p>
            <p className="text-xs text-primary-500 truncate">{adminName}</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="إغلاق"
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-primary-500 hover:bg-primary-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-l from-primary-600 to-primary-500 text-white shadow-soft'
                    : 'text-primary-700 hover:bg-primary-50'
                }`}
              >
                <span className={active ? 'text-white' : 'text-primary-400'}>{icons[l.icon]}</span>
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-primary-100">
          <button onClick={handleSignOut} className="btn-outline w-full justify-center text-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            تسجيل الخروج
          </button>
        </div>
      </aside>
    </>
  );
}
