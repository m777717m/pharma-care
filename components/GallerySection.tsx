type Image = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  download_url: string;
};

export default function GallerySection({ images }: { images: Image[] }) {
  return (
    <section id="gallery" className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="section-title">الصور التثقيفية</h2>
        <p className="section-subtitle">مواد تثقيفية مرئية يمكن تحميلها ومشاركتها</p>

        {images.length === 0 ? (
          <p className="text-gray-500">لا توجد صور مضافة حالياً.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img) => (
              <div key={img.id} className="card overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.image_url} alt={img.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-primary-800 mb-1">{img.title}</h3>
                  {img.description && <p className="text-sm text-gray-600 mb-3">{img.description}</p>}
                  <a href={img.download_url} download className="btn-primary">
                    تحميل الصورة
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
