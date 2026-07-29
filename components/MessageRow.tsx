'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Reader = { name: string; read_at: string };
type Message = { id: string; visitor_name: string; visitor_email: string; message: string; is_read: boolean; created_at: string };

export default function MessageRow({ message, readers, canDelete }: { message: Message; readers: Reader[]; canDelete: boolean }) {
  const [open, setOpen] = useState(false);
  const [localReaders, setLocalReaders] = useState(readers);
  const [deleting, setDeleting] = useState(false);
  const [removed, setRemoved] = useState(false);
  const supabase = createClient();
  const router = useRouter();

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

  async function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();
    if (!confirm('حذف هذه الرسالة نهائياً؟')) return;
    setDeleting(true);
    const res = await fetch('/api/messages', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: message.id }) });
    if (res.ok) { setRemoved(true); router.refresh(); }
    else { const j = await res.json(); alert(j.error || 'تعذّر الحذف'); setDeleting(false); }
  }

  if (removed) return null;
  const isRead = localReaders.length > 0;

  return (
    <div className={`card overflow-hidden ${!isRead ? 'border-r-4 border-r-amber-400' : ''} ${deleting ? 'opacity-40' : ''}`}>
      <div className="flex items-center gap-2 p-4">
        <button onClick={handleToggle} className="flex items-center justify-between text-right gap-3 flex-1 min-w-0">
          <div className="min-w-0 flex-1">
            <p className="font-bold text-primary-950 truncate">
              {message.visitor_name} <span className="text-primary-700/50 font-normal text-sm">— {message.visitor_email}</span>
            </p>
            <p className="text-xs text-primary-700/40 mt-1">{new Date(message.created_at).toLocaleString('ar-SA')}</p>
          </div>
          <span className={`text-xs px-3 py-1.5 rounded-full font-bold shrink-0 ${isRead ? 'bg-primary-100 text-primary-700' : 'bg-amber-100 text-amber-700'}`}>
            {isRead ? 'مقروءة' : 'جديدة'}
          </span>
        </button>
        {canDelete && (
          <button onClick={handleDelete} disabled={deleting} className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 shrink-0" aria-label="حذف الرسالة">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        )}
      </div>
      {open && (
        <div className="px-4 pb-4 border-t border-primary-100 pt-4 space-y-3">
          <p className="text-primary-900 whitespace-pre-line leading-relaxed bg-primary-50/50 rounded-xl p-4">{message.message}</p>
          {isRead && (
            <div className="text-xs text-primary-700/50">
              <span className="font-bold">قرأها: </span>
              {localReaders.map((r) => `${r.name} (${new Date(r.read_at).toLocaleDateString('ar-SA')})`).join('، ')}
            </div>
          )}
          <a href={`mailto:${message.visitor_email}`} className="btn-outline text-xs inline-flex">الرد عبر البريد</a>
        </div>
      )}
    </div>
  );
}
