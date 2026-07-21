export default function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} قسم الرعاية الصيدلانية. جميع الحقوق محفوظة.</p>
        <a href="/admin/login" className="text-primary-300 hover:text-white">
          دخول المشرفين
        </a>
      </div>
    </footer>
  );
}
