'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Reader = { name: string; read_at: string };
type Message = { id: string; visitor_name: string; visitor_email: string; message: string; is_read: boolean; created_at: string };

export default function MessageRow({ message, readers }: { message: Message; readers: Reader[] }) {
  const [open, setOpen] = useState(false);
  const [localReaders, setLocalReaders] = useState(readers);
  const supabase = createClient();

  async function handleToggle() {
    const next = !open;
    setOpen(next);
    if (next) {
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData.user?.id;
      if (!uid) return;
      await supabase.from('message_reads').insert({ message_id: message.id, admin_id: uid });
      const { data: profile } = await supabase.from('admin_profiles').select('full_name').eq('id', uid).single();
      const already = localReaders.some((r) => r.name === profile?.full_name);
      if (!already && profile) setLocalReaders([...localReaders, { name: profile.full_name, read_at: new Date().toISOString() }]);
    }
  }

  const isRead = localReaders.length > 0;

  return (
    <div className={`card overflow-hidden ${!isRead ? 'border-r-4 border-r-amber-400' : ''}`}>
      <button onClick={handleToggle} className="w-full flex items-center justify-between text-right p-4 gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-bold text-primary-900 truncate">
            {message.visitor_name} <span className="text-slate-400 font-normal text-sm">— {message.visitor_email}</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">{new Date(message.created_at).toLocaleString('ar-SA')}</p>
        </div>
        <span className={`text-xs px-3 py-1.5 rounded-full font-medium shrink-0 ${isRead ? 'bg-primary-100 text-primary-700' : 'bg-amber-100 text-amber-700'}`}>
          {isRead ? 'مقروءة' : 'جديدة'}
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4 border-t border-primary-100 pt-4 space-y-3">
          <p className="text-slate-700 whitespace-pre-line leading-relaxed bg-slate-50 rounded-xl p-4">{message.message}</p>
          {isRead && (
            <div className="text-xs text-slate-500">
              <span className="font-bold">تمت القراءة بواسطة: </span>
              {localReaders.map((r) => `${r.name} (${new Date(r.read_at).toLocaleDateString('ar-SA')})`).join('، ')}
            </div>
          )}
          <a href={`mailto:${message.visitor_email}`} className="btn-outline text-xs inline-flex">الرد عبر البريد</a>
        </div>
      )}
    </div>
  );
}
