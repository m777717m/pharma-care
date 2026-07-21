'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Profile = {
  id: string;
  full_name: string;
  role: 'super_admin' | 'admin';
  can_manage_content: boolean;
  can_manage_messages: boolean;
  can_manage_admins: boolean;
};

export default function AdminsPage() {
  const supabase = createClient();
  const [admins, setAdmins] = useState<Profile[]>([]);
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'admin' as 'admin' | 'super_admin' });
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const { data } = await supabase.from('admin_profiles').select('*').order('full_name');
    setAdmins(data ?? []);
  }
  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/admins', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error);
      return;
    }
    setForm({ full_name: '', email: '', password: '', role: 'admin' });
    load();
  }

  async function togglePermission(p: Profile, field: keyof Profile) {
    const updated = { ...p, [field]: !p[field] };
    await fetch('/api/admins', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا المشرف؟ سيتم حذف حسابه بالكامل.')) return;
    await fetch('/api/admins', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-800 mb-6">إدارة المشرفين</h1>

      <form onSubmit={handleCreate} className="card p-5 space-y-3 mb-8 max-w-xl">
        <h2 className="font-semibold text-primary-700">إضافة مشرف جديد</h2>
        <input
          placeholder="الاسم الكامل"
          required
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <input
          type="email"
          placeholder="البريد الإلكتروني"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <input
          type="password"
          placeholder="كلمة المرور المبدئية"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value as 'admin' | 'super_admin' })}
          className="w-full rounded-lg border border-primary-200 px-3 py-2"
        >
          <option value="admin">مشرف</option>
          <option value="super_admin">مالك الموقع (Super Admin)</option>
        </select>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" className="btn-primary">
          إنشاء الحساب
        </button>
      </form>

      <div className="space-y-3">
        {admins.map((a) => (
          <div key={a.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-primary-800">{a.full_name}</p>
                <p className="text-xs text-gray-500">{a.role === 'super_admin' ? 'مالك الموقع' : 'مشرف'}</p>
              </div>
              <button onClick={() => handleDelete(a.id)} className="text-xs text-red-600 hover:underline">
                حذف
              </button>
            </div>
            <div className="flex flex-wrap gap-4 mt-3 text-sm">
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={a.can_manage_content}
                  onChange={() => togglePermission(a, 'can_manage_content')}
                />
                إدارة المحتوى
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={a.can_manage_messages}
                  onChange={() => togglePermission(a, 'can_manage_messages')}
                />
                إدارة الرسائل
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={a.can_manage_admins}
                  onChange={() => togglePermission(a, 'can_manage_admins')}
                />
                إدارة المشرفين
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
