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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img) => (
              <div key={img.id} className="card overflow-hidden group">
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.image_url}
                    alt={img.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-primary-900 mb-1.5">{img.title}</h3>
                  {img.description && <p className="text-sm text-slate-500 mb-4 leading-relaxed">{img.description}</p>}
                  <a href={img.download_url} download className="btn-primary text-xs">
                    ⬇ تحميل الصورة
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
