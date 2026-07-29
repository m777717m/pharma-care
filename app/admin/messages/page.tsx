import { createClient } from '@/lib/supabase/server';
import MessageRow from '@/components/MessageRow';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const supabase = createClient();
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
      <h1 className="admin-title"><span>📬</span> الرسائل والملاحظات الواردة</h1>
      {unread > 0 && (
        <div className="mb-5 inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-sm font-medium rounded-xl px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> لديك {unread} رسالة غير مقروءة
        </div>
      )}
      <div className="space-y-3">
        {(messages ?? []).length === 0 && (
          <div className="card p-10 text-center text-primary-400"><p className="text-4xl mb-3">📭</p><p>لا توجد رسائل حتى الآن.</p></div>
        )}
        {(messages ?? []).map((m) => <MessageRow key={m.id} message={m} readers={readsByMessage.get(m.id) ?? []} />)}
      </div>
    </div>
  );
}
