import Image from 'next/image';

const links = [
  { href: '#videos', label: 'الفيديوهات' },
  { href: '#gallery', label: 'الصور التثقيفية' },
  { href: '#pdfs', label: 'الملفات' },
  { href: '#about', label: 'عن القسم' },
  { href: '#links', label: 'روابط مفيدة' },
  { href: '#contact', label: 'تواصل معنا' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-primary-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between gap-3">
        <a href="#" className="flex items-center gap-3 shrink-0">
          <Image
            src="/logo.png"
            alt="تجمع الجوف الصحي"
            width={150}
            height={135}
            className="h-12 sm:h-14 w-auto"
            priority
          />
          <div className="hidden sm:block border-r-2 border-primary-200 pr-3 mr-1">
            <p className="font-bold text-primary-900 leading-tight">الرعاية الصيدلانية</p>
            <p className="text-xs text-primary-500">تجمع الجوف الصحي</p>
          </div>
        </a>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-primary-800">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative hover:text-primary-600 transition-colors after:absolute after:bottom-[-4px] after:right-0 after:h-0.5 after:w-0 after:bg-primary-500 after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* زر دخول المشرفين - أيقونة مميزة */}
          <a
            href="/admin/login"
            aria-label="دخول المشرفين"
            title="دخول المشرفين"
            className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center shadow-soft hover:shadow-lift hover:scale-105 transition-all"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
