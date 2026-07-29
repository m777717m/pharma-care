import { createClient } from '@/lib/supabase/server';
import MessageRow from '@/components/MessageRow';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let canDelete = false;
  if (user) {
    const { data: profile } = await supabase.from('admin_profiles').select('role, can_manage_messages').eq('id', user.id).single();
    canDelete = !!profile && (profile.role === 'super_admin' || profile.can_manage_messages);
  }

  const { data: messages } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
  const { data: reads } = await supabase.from('message_reads').select('message_id, read_at, admin_profiles(full_name)');

  const readsByMessage = new Map<string, { name: string; read_at: string }[]>();
  (reads ?? []).forEach((r: any) => {
    const list = readsByMessage.get(r.message_id) ?? [];
    list.push({ name: r.admin_profiles?.full_name ?? 'مشرف', read_at: r.read_at });
    readsByMessage.set(r.message_id, list);
  });

  const unread = (messages ?? []).filter((m) => !m.is_read).length;

  return (
    <div>
      <h1 className="admin-title"><span>📬</span> الرسائل الواردة</h1>
      {unread > 0 && (
        <div className="mb-5 inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-sm font-bold rounded-xl px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> {unread} رسالة غير مقروءة
        </div>
      )}
      <div className="space-y-3">
        {(messages ?? []).length === 0 && (
          <div className="card border-dashed border-2 border-primary-200 bg-primary-50/30 p-12 text-center text-primary-400"><p>لا توجد رسائل بعد</p></div>
        )}
        {(messages ?? []).map((m) => (
          <MessageRow key={m.id} message={m} readers={readsByMessage.get(m.id) ?? []} canDelete={canDelete} />
        ))}
      </div>
    </div>
  );
}
