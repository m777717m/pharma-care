import HorizontalScroller from './HorizontalScroller';

type Video = { id: string; youtube_id: string; title: string; description: string | null; thumbnail_url: string | null };

export default function VideoSection({ videos }: { videos: Video[] }) {
  return (
    <section id="videos" className="max-w-6xl mx-auto px-4 py-20">
      <p className="eyebrow">محتوى مرئي</p>
      <h2 className="section-title">الفيديوهات التعليمية</h2>
      <p className="section-subtitle">مقاطع مختارة حول الرعاية الصيدلانية والاستخدام الآمن للأدوية.</p>

      {videos.length === 0 ? (
        <EmptyState label="لا توجد فيديوهات بعد" />
      ) : (
        <HorizontalScroller>
          {videos.map((v) => (
            <a key={v.id} href={`https://www.youtube.com/watch?v=${v.youtube_id}`} target="_blank" rel="noopener noreferrer" className="card card-hover overflow-hidden group scroll-card">
              <div className="relative aspect-video bg-primary-100">
                {v.thumbnail_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={v.thumbnail_url} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-primary-950/50 to-transparent">
                  <span className="w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-white text-primary-600 flex items-center justify-center shadow-lift group-hover:scale-110 transition-transform">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </span>
                </span>
              </div>
              <div className="p-3.5">
                <h3 className="font-bold text-primary-950 text-sm leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors">{v.title}</h3>
                {v.description && <p className="text-xs text-primary-700/60 line-clamp-2 leading-relaxed mt-1.5">{v.description}</p>}
              </div>
            </a>
          ))}
        </HorizontalScroller>
      )}
    </section>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="card border-dashed border-2 border-primary-200 bg-primary-50/30 p-12 text-center text-primary-400">
      <p>{label}</p>
    </div>
  );
}
