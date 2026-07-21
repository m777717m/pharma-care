type PdfDoc = {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
};

export default function PDFSection({ docs }: { docs: PdfDoc[] }) {
  return (
    <section id="pdfs" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="section-title">ملفات ومستندات PDF</h2>
      <p className="section-subtitle">أدلة ومنشورات صيدلانية قابلة للتحميل أو الفتح المباشر</p>

      {docs.length === 0 ? (
        <p className="text-gray-500">لا توجد ملفات مضافة حالياً.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {docs.map((d) => (
            <div key={d.id} className="card p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center font-bold">PDF</span>
                <h3 className="font-semibold text-primary-800">{d.title}</h3>
              </div>
              {d.description && <p className="text-sm text-gray-600">{d.description}</p>}
              <a href={d.file_url} target="_blank" rel="noopener noreferrer" className="btn-outline mt-auto">
                فتح / تحميل الملف
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
