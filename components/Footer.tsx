import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-xl p-2">
              <Image src="/logo.png" alt="تجمع الجوف الصحي" width={90} height={81} className="h-12 w-auto" />
            </div>
            <div>
              <p className="font-bold text-white">الرعاية الصيدلانية</p>
              <p className="text-xs text-primary-300">تجمع الجوف الصحي</p>
            </div>
          </div>
          <a href="/admin/login" className="text-sm text-primary-300 hover:text-white transition-colors">
            دخول المشرفين
          </a>
        </div>
        <div className="border-t border-primary-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-primary-400">
          <p>© {new Date().getFullYear()} قسم الرعاية الصيدلانية — تجمع الجوف الصحي. جميع الحقوق محفوظة.</p>
          <p dir="ltr" className="font-medium">
            By Ph. Meshal Alshammari
          </p>
        </div>
      </div>
    </footer>
  );
}
