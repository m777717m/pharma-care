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

  return (
    <section id="contact" className="bg-white py-16">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="section-title text-center">تواصل معنا</h2>
        <p className="section-subtitle text-center">لديك سؤال أو ملاحظة؟ راسلنا وسنقوم بالرد عليك</p>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary-800 mb-1">الاسم</label>
            <input
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-primary-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary-800 mb-1">البريد الإلكتروني</label>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-primary-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary-800 mb-1">الملاحظة / الرسالة</label>
            <textarea
              name="message"
              required
              rows={5}
              className="w-full rounded-lg border border-primary-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center">
            {status === 'sending' ? 'جاري الإرسال...' : 'إرسال الرسالة'}
          </button>

          {status === 'sent' && <p className="text-green-600 text-sm text-center">تم إرسال رسالتك بنجاح، شكراً لتواصلك معنا.</p>}
          {status === 'error' && <p className="text-red-600 text-sm text-center">حدث خطأ أثناء الإرسال، حاول مرة أخرى.</p>}
        </form>
      </div>
    </section>
  );
}
