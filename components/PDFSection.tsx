import HorizontalScroller from './HorizontalScroller';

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
        <HorizontalScroller>
          {docs.map((d) => (
            <div key={d.id} className="card p-4 flex flex-col gap-2.5 scroll-card">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold text-[11px] shadow-soft shrink-0">
                PDF
              </span>
              <h3 className="font-bold text-primary-900 text-sm leading-snug line-clamp-2">{d.title}</h3>
              {d.description && (
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{d.description}</p>
              )}
              <a
                href={d.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-[11px] px-3 py-2 mt-auto justify-center"
              >
                فتح / تحميل
              </a>
            </div>
          ))}
        </HorizontalScroller>
      )}
    </section>
  );
}
