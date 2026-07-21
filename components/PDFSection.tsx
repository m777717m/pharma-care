type PdfDoc = {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
};

export default function PDFSection({ docs }: { docs: PdfDoc[] }) {
  return (
    <section id="pdfs" className="max-w-6xl mx-auto px-4 py-20">
      <span className="section-badge">📄 مستندات</span>
      <h2 className="section-title">ملفات ومستندات PDF</h2>
      <p className="section-subtitle">أدلة ومنشورات صيدلانية للتحميل أو الاطلاع المباشر</p>

      {docs.length === 0 ? (
        <div className="card p-10 text-center text-primary-400">
          <p className="text-4xl mb-3">📄</p>
          <p>سيتم إضافة الملفات قريباً</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {docs.map((d) => (
            <div key={d.id} className="card p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold text-sm shadow-soft shrink-0">
                  PDF
                </span>
                <h3 className="font-bold text-primary-900 leading-snug">{d.title}</h3>
              </div>
              {d.description && <p className="text-sm text-slate-500 leading-relaxed">{d.description}</p>}
              <a href={d.file_url} target="_blank" rel="noopener noreferrer" className="btn-outline mt-auto text-xs justify-center">
                فتح / تحميل الملف
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
