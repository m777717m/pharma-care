import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';
import './globals.css';

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-tajawal',
});

export const metadata: Metadata = {
  title: 'الرعاية الصيدلانية | تجمع الجوف الصحي',
  description:
    'قسم الرعاية الصيدلانية بتجمع الجوف الصحي - محتوى تعليمي وتثقيفي موثوق حول الاستخدام الآمن للأدوية وخدمات صيدلانية متكاملة',
  icons: { icon: '/logo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body>{children}</body>
    </html>
  );
}
