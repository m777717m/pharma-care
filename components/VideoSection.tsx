import HorizontalScroller from './HorizontalScroller';

type Video = {
  id: string;
  youtube_id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
};

export default function VideoSection({ videos }: { videos: Video[] }) {
  return (
    <section id="videos" className="max-w-6xl mx-auto px-4 py-20">
      <span className="section-badge">🎬 محتوى مرئي</span>
      <h2 className="section-title">الفيديوهات التعليمية</h2>
      <p className="section-subtitle">مقاطع مختارة حول الرعاية الصيدلانية والاستخدام الآمن للأدوية</p>

      {videos.length === 0 ? (
        <div className="card p-10 text-center text-primary-400">
          <p className="text-4xl mb-3">🎥</p>
          <p>سيتم إضافة الفيديوهات التعليمية قريباً</p>
        </div>
      ) : (
        <HorizontalScroller>
          {videos.map((v) => (
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.youtube_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card overflow-hidden group scroll-card"
            >
              <div className="relative aspect-video bg-primary-100">
                {v.thumbnail_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={v.thumbnail_url}
                    alt={v.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-primary-950/40 to-transparent">
                  <span className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/90 text-primary-600 flex items-center justify-center text-sm shadow-lift group-hover:scale-110 transition-transform">
                    ▶
                  </span>
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-primary-900 text-sm leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {v.title}
                </h3>
                {v.description && (
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mt-1.5">{v.description}</p>
                )}
              </div>
            </a>
          ))}
        </HorizontalScroller>
      )}
    </section>
  );
}
