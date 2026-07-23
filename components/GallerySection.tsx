import HorizontalScroller from './HorizontalScroller';

type Img = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  download_url: string;
};

export default function GallerySection({ images }: { images: Img[] }) {
  return (
    <section id="gallery" className="bg-white border-y border-primary-100/60 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <span className="section-badge">🖼 مواد توعوية</span>
        <h2 className="section-title">الصور التثقيفية</h2>
        <p className="section-subtitle">مواد تثقيفية مرئية جاهزة للتحميل والمشاركة</p>

        {images.length === 0 ? (
          <div className="card p-10 text-center text-primary-400">
            <p className="text-4xl mb-3">🖼</p>
            <p>سيتم إضافة الصور التثقيفية قريباً</p>
          </div>
        ) : (
          <HorizontalScroller>
            {images.map((img) => (
              <div key={img.id} className="card overflow-hidden group scroll-card flex flex-col">
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.image_url}
                    alt={img.title}
                    className="w-full h-32 lg:h-28 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="font-bold text-primary-900 text-sm leading-snug line-clamp-2">{img.title}</h3>
                  {img.description && (
                    <p className="text-xs text-slate-500 leading-relaxed mt-1.5 line-clamp-2">{img.description}</p>
                  )}
                  <a
                    href={img.download_url}
                    download
                    className="btn-primary text-[11px] px-3 py-2 mt-3 justify-center"
                  >
                    ⬇ تحميل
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
