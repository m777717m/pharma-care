'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Reader = { name: string; read_at: string };
type Message = {
  id: string;
  visitor_name: string;
  visitor_email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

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

      // إدراج سجل قراءة (يفشل بصمت لو كان موجوداً مسبقاً بسبب المفتاح الأساسي المركّب)
      await supabase.from('message_reads').insert({ message_id: message.id, admin_id: uid });

      const { data: profile } = await supabase
        .from('admin_profiles')
        .select('full_name')
        .eq('id', uid)
        .single();

      const alreadyListed = localReaders.some((r) => r.name === profile?.full_name);
      if (!alreadyListed && profile) {
        setLocalReaders([...localReaders, { name: profile.full_name, read_at: new Date().toISOString() }]);
      }
    }
  }

  return (
    <div className="card p-4">
      <button onClick={handleToggle} className="w-full flex items-center justify-between text-right">
        <div>
          <p className="font-semibold text-primary-800">
            {message.visitor_name} <span className="text-gray-400 font-normal">— {message.visitor_email}</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(message.created_at).toLocaleString('ar-SA')}
          </p>
        </div>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            localReaders.length > 0 ? 'bg-primary-100 text-primary-700' : 'bg-amber-100 text-amber-700'
          }`}
        >
          {localReaders.length > 0 ? 'مقروءة' : 'غير مقروءة'}
        </span>
      </button>

      {open && (
        <div className="mt-4 border-t border-primary-100 pt-4 space-y-3">
          <p className="text-gray-700 whitespace-pre-line">{message.message}</p>

          {localReaders.length > 0 && (
            <div className="text-xs text-gray-500">
              <span className="font-medium">تمت القراءة بواسطة: </span>
              {localReaders
                .map((r) => `${r.name} (${new Date(r.read_at).toLocaleDateString('ar-SA')})`)
                .join('، ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
