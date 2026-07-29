import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100 mt-24">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-2xl p-2.5">
              <Image src="/logo.png" alt="تجمع الجوف الصحي" width={88} height={79} className="h-11 w-auto" />
            </div>
            <div>
              <p className="font-display font-extrabold text-white">الرعاية الصيدلانية</p>
              <p className="text-xs text-primary-300 mt-0.5">تجمع الجوف الصحي</p>
            </div>
          </div>
          <a href="/admin/login" className="text-sm text-primary-300 hover:text-white transition-colors">
            دخول المشرفين ←
          </a>
        </div>
        <div className="border-t border-primary-800/60 mt-9 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-400">
          <p>© {new Date().getFullYear()} قسم الرعاية الصيدلانية — تجمع الجوف الصحي.</p>
          <p dir="ltr" className="font-medium tracking-wide">By Ph. Meshal Alshammari</p>
        </div>
      </div>
    </footer>
  );
}
