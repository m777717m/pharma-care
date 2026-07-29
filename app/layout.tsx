import type { Metadata } from 'next';
import { Cairo, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';

// خط العناوين: Cairo — هندسي، معماري، يمنح طابعاً رسمياً موثوقاً
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-display',
});

// خط النص: IBM Plex Sans Arabic — مصمم للواجهات والبيانات، عالي الوضوح
const plex = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'الرعاية الصيدلانية | تجمع الجوف الصحي',
  description:
    'قسم الرعاية الصيدلانية بتجمع الجوف الصحي — مرجع تعليمي وتثقيفي للممارسين الصحيين حول الاستخدام الأمثل والآمن للأدوية.',
  icons: { icon: '/logo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
