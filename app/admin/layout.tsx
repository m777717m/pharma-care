import { createClient } from '@/lib/supabase/server';
import AdminSidebar from '@/components/AdminSidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // صفحة تسجيل الدخول: لا يوجد مستخدم بعد، اعرض المحتوى بدون الشريط الجانبي
  if (!user) {
    return <div className="min-h-screen bg-primary-50">{children}</div>;
  }

  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return (
    <div className="min-h-screen flex bg-primary-50">
      <AdminSidebar
        adminName={profile?.full_name ?? user.email ?? ''}
        isSuperAdmin={profile?.role === 'super_admin'}
      />
      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
