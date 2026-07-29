'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Profile = { id: string; full_name: string; role: 'super_admin' | 'admin'; can_manage_content: boolean; can_manage_messages: boolean; can_manage_admins: boolean };

export default function AdminsPage() {
  const supabase = createClient();
  const [admins, setAdmins] = useState<Profile[]>([]);
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'admin' as 'admin' | 'super_admin' });
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function load() { const { data } = await supabase.from('admin_profiles').select('*').order('full_name'); setAdmins(data ?? []); }
  useEffect(() => { load(); }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault(); setError(null);
    const res = await fetch('/api/admins', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const json = await res.json();
    if (!res.ok) { setError(json.error); return; }
    setForm({ full_name: '', email: '', password: '', role: 'admin' }); setShowForm(false); load();
  }
  async function togglePermission(p: Profile, field: keyof Profile) {
    const updated = { ...p, [field]: !p[field] };
    await fetch('/api/admins', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
    load();
  }
  async function handleDelete(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا المشرف؟ سيتم حذف حسابه بالكامل.')) return;
    await fetch('/api/admins', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="admin-title mb-0"><span>👥</span> إدارة المشرفين</h1>
        {!showForm && <button onClick={() => setShowForm(true)} className="btn-primary text-sm">+ مشرف جديد</button>}
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="card p-5 space-y-3 mb-8">
          <h2 className="font-bold text-primary-800">إضافة مشرف جديد</h2>
          <div><label className="admin-label">الاسم الكامل</label><input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="admin-input" /></div>
          <div><label className="admin-label">البريد الإلكتروني</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="admin-input" dir="ltr" /></div>
          <div><label className="admin-label">كلمة المرور المبدئية</label><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="admin-input" dir="ltr" /></div>
          <div><label className="admin-label">الدور</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as any })} className="admin-input">
              <option value="admin">مشرف</option><option value="super_admin">مالك الموقع (Super Admin)</option>
            </select>
          </div>
          {error && <p className="text-red-600 text-sm bg-red-50 rounded-lg py-2 px-3">{error}</p>}
          <div className="flex gap-2"><button type="submit" className="btn-primary">إنشاء الحساب</button><button type="button" className="btn-outline" onClick={() => setShowForm(false)}>إلغاء</button></div>
        </form>
      )}

      <div className="space-y-3">
        {admins.map((a) => (
          <div key={a.id} className="card p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center font-bold shrink-0">
                  {a.full_name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-primary-900 truncate">{a.full_name}</p>
                  <p className="text-xs text-primary-500">{a.role === 'super_admin' ? '⭐ مالك الموقع' : 'مشرف'}</p>
                </div>
              </div>
              <button onClick={() => handleDelete(a.id)} className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 shrink-0" aria-label="حذف">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 pt-4 border-t border-primary-50 text-sm">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={a.can_manage_content} onChange={() => togglePermission(a, 'can_manage_content')} className="rounded accent-primary-600" /> إدارة المحتوى</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={a.can_manage_messages} onChange={() => togglePermission(a, 'can_manage_messages')} className="rounded accent-primary-600" /> إدارة الرسائل</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={a.can_manage_admins} onChange={() => togglePermission(a, 'can_manage_admins')} className="rounded accent-primary-600" /> إدارة المشرفين</label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
