import HorizontalScroller from './HorizontalScroller';

type PdfDoc = { id: string; title: string; description: string | null; file_url: string };

export default function PDFSection({ docs }: { docs: PdfDoc[] }) {
  return (
    <section id="pdfs" className="max-w-6xl mx-auto px-4 py-20">
      <p className="eyebrow">مستندات</p>
      <h2 className="section-title">الملفات والأدلة</h2>
      <p className="section-subtitle">منشورات وأدلة صيدلانية للتحميل أو الاطلاع المباشر.</p>

      {docs.length === 0 ? (
        <div className="card border-dashed border-2 border-primary-200 bg-primary-50/30 p-12 text-center text-primary-400"><p>لا توجد ملفات بعد</p></div>
      ) : (
        <HorizontalScroller>
          {docs.map((d) => (
            <div key={d.id} className="card card-hover p-4 flex flex-col gap-3 scroll-card">
              <span className="w-11 h-11 rounded-xl bg-ocean text-white flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </span>
              <h3 className="font-bold text-primary-950 text-sm leading-snug line-clamp-2">{d.title}</h3>
              {d.description && <p className="text-xs text-primary-700/60 leading-relaxed line-clamp-2">{d.description}</p>}
              <a href={d.file_url} target="_blank" rel="noopener noreferrer" className="btn-outline text-[11px] px-3 py-2 mt-auto">فتح الملف</a>
            </div>
          ))}
        </HorizontalScroller>
      )}
    </section>
  );
}
