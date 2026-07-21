'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

const baseLinks = [
  { href: '/admin/dashboard', label: 'الرئيسية' },
  { href: '/admin/messages', label: 'الرسائل الواردة' },
  { href: '/admin/videos', label: 'الفيديوهات' },
  { href: '/admin/gallery', label: 'الصور التثقيفية' },
  { href: '/admin/pdfs', label: 'ملفات PDF' },
  { href: '/admin/links', label: 'الروابط المفيدة' },
  { href: '/admin/about', label: 'التعريف بالقسم' },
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

  const links = isSuperAdmin
    ? [...baseLinks, { href: '/admin/admins', label: 'إدارة المشرفين' }]
    : baseLinks;

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="w-64 bg-white border-l border-primary-100 flex flex-col">
      <div className="p-5 border-b border-primary-100">
        <p className="font-bold text-primary-800">لوحة التحكم</p>
        <p className="text-xs text-gray-500 mt-1 truncate">{adminName}</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`block rounded-lg px-3 py-2 text-sm ${
              pathname === l.href
                ? 'bg-primary-600 text-white'
                : 'text-primary-700 hover:bg-primary-50'
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="p-3 border-t border-primary-100">
        <button onClick={handleSignOut} className="btn-outline w-full justify-center">
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
