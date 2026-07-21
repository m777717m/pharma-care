import { createClient } from '@/lib/supabase/server';
import MessageRow from '@/components/MessageRow';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const supabase = createClient();

  const { data: messages } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  const { data: reads } = await supabase
    .from('message_reads')
    .select('message_id, read_at, admin_profiles(full_name)');

  const readsByMessage = new Map<string, { name: string; read_at: string }[]>();
  (reads ?? []).forEach((r: any) => {
    const list = readsByMessage.get(r.message_id) ?? [];
    list.push({ name: r.admin_profiles?.full_name ?? 'مشرف', read_at: r.read_at });
    readsByMessage.set(r.message_id, list);
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">الرسائل والملاحظات الواردة</h1>

      <div className="space-y-3">
        {(messages ?? []).length === 0 && <p className="text-gray-500">لا توجد رسائل حتى الآن.</p>}

        {(messages ?? []).map((m) => (
          <MessageRow key={m.id} message={m} readers={readsByMessage.get(m.id) ?? []} />
        ))}
      </div>
    </div>
  );
}
