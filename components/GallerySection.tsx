import HorizontalScroller from './HorizontalScroller';

type Img = { id: string; title: string; description: string | null; image_url: string; download_url: string };

export default function GallerySection({ images }: { images: Img[] }) {
  return (
    <section id="gallery" className="bg-sand border-y border-primary-100 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <p className="eyebrow">مواد توعوية</p>
        <h2 className="section-title">الصور التثقيفية</h2>
        <p className="section-subtitle">مواد مرئية جاهزة للتحميل والمشاركة مع المرضى والزملاء.</p>

        {images.length === 0 ? (
          <div className="card border-dashed border-2 border-primary-200 bg-white/50 p-12 text-center text-primary-400"><p>لا توجد صور بعد</p></div>
        ) : (
          <HorizontalScroller>
            {images.map((img) => (
              <div key={img.id} className="card card-hover overflow-hidden group scroll-card flex flex-col">
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.image_url} alt={img.title} className="w-full h-32 lg:h-28 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3.5 flex flex-col flex-1">
                  <h3 className="font-bold text-primary-950 text-sm leading-snug line-clamp-2">{img.title}</h3>
                  {img.description && <p className="text-xs text-primary-700/60 leading-relaxed mt-1.5 line-clamp-2">{img.description}</p>}
                  <a href={img.download_url} download className="btn-primary text-[11px] px-3 py-2 mt-3">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    تحميل
                  </a>
                </div>
              </div>
            ))}
          </HorizontalScroller>
        )}
      </div>
    </section>
  );
}
