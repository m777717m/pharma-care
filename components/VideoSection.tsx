type Video = {
  id: string;
  youtube_id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
};

export default function VideoSection({ videos }: { videos: Video[] }) {
  return (
    <section id="videos" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="section-title">الفيديوهات التعليمية</h2>
      <p className="section-subtitle">مقاطع فيديو مختارة حول الرعاية الصيدلانية واستخدام الأدوية بأمان</p>

      {videos.length === 0 ? (
        <p className="text-gray-500">لا توجد فيديوهات مضافة حالياً.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v) => (
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.youtube_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card overflow-hidden group"
            >
              <div className="relative aspect-video bg-primary-100">
                {v.thumbnail_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={v.thumbnail_url}
                    alt={v.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                )}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center">▶</span>
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-primary-800 mb-1">{v.title}</h3>
                {v.description && <p className="text-sm text-gray-600 line-clamp-2">{v.description}</p>}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
