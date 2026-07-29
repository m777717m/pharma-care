'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError('بيانات الدخول غير صحيحة'); setLoading(false); return; }
    router.push('/admin/dashboard'); router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-100 via-slate-50 to-primary-50 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <Image src="/logo.png" alt="تجمع الجوف الصحي" width={120} height={108} className="h-20 w-auto mb-3" priority />
          <h1 className="text-lg font-bold text-primary-900">لوحة تحكم الرعاية الصيدلانية</h1>
          <p className="text-sm text-primary-500">تجمع الجوف الصحي</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-7 space-y-4">
          <div>
            <label className="admin-label">البريد الإلكتروني</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="admin-input" dir="ltr" />
          </div>
          <div>
            <label className="admin-label">كلمة المرور</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="admin-input" dir="ltr" />
          </div>
          {error && <p className="text-red-600 text-sm bg-red-50 rounded-lg py-2 px-3 text-center">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
            {loading ? 'جاري الدخول...' : 'دخول'}
          </button>
        </form>
        <a href="/" className="block text-center text-sm text-primary-500 hover:text-primary-700 mt-5">← العودة للموقع</a>
      </div>
    </div>
  );
}
