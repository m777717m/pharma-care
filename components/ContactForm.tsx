'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = {
      visitor_name: (form.elements.namedItem('name') as HTMLInputElement).value,
      visitor_email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full rounded-xl border-2 border-primary-100 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:border-primary-400 focus:bg-white transition-colors';

  return (
    <section id="contact" className="bg-white border-t border-primary-100/60 py-20">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center">
          <span className="section-badge">✉️ نسعد بتواصلكم</span>
          <h2 className="section-title">تواصل معنا</h2>
          <p className="section-subtitle">لديك سؤال أو ملاحظة أو اقتراح؟ راسلنا وسيصلك ردنا</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 space-y-5">
          <div>
            <label className="block text-sm font-bold text-primary-900 mb-2">الاسم</label>
            <input name="name" type="text" required className={inputClass} placeholder="اسمك الكريم" />
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-900 mb-2">البريد الإلكتروني</label>
            <input name="email" type="email" required className={inputClass} placeholder="example@email.com" dir="ltr" />
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-900 mb-2">الملاحظة / الرسالة</label>
            <textarea name="message" required rows={5} className={inputClass} placeholder="اكتب رسالتك هنا..." />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center py-3.5">
            {status === 'sending' ? 'جاري الإرسال...' : 'إرسال الرسالة'}
          </button>

          {status === 'sent' && (
            <p className="text-emerald-600 text-sm text-center font-medium bg-emerald-50 rounded-xl py-3">
              ✓ تم إرسال رسالتك بنجاح، شكراً لتواصلك معنا
            </p>
          )}
          {status === 'error' && (
            <p className="text-red-600 text-sm text-center font-medium bg-red-50 rounded-xl py-3">
              حدث خطأ أثناء الإرسال، حاول مرة أخرى
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
