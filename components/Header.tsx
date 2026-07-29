import Image from 'next/image';

const links = [
  { href: '#videos', label: 'الفيديوهات' },
  { href: '#gallery', label: 'الصور التثقيفية' },
  { href: '#pdfs', label: 'الملفات' },
  { href: '#about', label: 'عن القسم' },
  { href: '#links', label: 'روابط مفيدة' },
  { href: '#contact', label: 'تواصل' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-primary-100">
      <div className="max-w-6xl mx-auto px-4 h-[68px] flex items-center justify-between gap-3">
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <Image src="/logo.png" alt="تجمع الجوف الصحي" width={132} height={119} className="h-11 w-auto" priority />
          <span className="hidden sm:block font-display font-extrabold text-primary-950 text-[15px] leading-none border-r border-primary-200 pr-2.5">
            الرعاية الصيدلانية
          </span>
        </a>

        <div className="flex items-center gap-5">
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-primary-800">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative py-1 hover:text-primary-500 transition-colors after:absolute after:bottom-0 after:right-0 after:h-0.5 after:w-0 after:bg-primary-500 after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="/admin/login"
            aria-label="دخول المشرفين"
            title="دخول المشرفين"
            className="shrink-0 w-10 h-10 rounded-xl bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-all hover:scale-105"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
