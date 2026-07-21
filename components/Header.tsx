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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-primary-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold">ص</div>
          <span className="font-bold text-primary-800">الرعاية الصيدلانية</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-primary-700">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary-900">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
