type Link = { id: string; title: string; url: string; description: string | null };

export default function LinksSection({ links }: { links: Link[] }) {
  return (
    <section id="links" className="bg-sand border-y border-primary-100 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <p className="eyebrow">مصادر موثوقة</p>
        <h2 className="section-title">روابط ومراجع مفيدة</h2>
        <p className="section-subtitle">مراجع طبية وصيدلانية معتمدة للممارسين الصحيين.</p>

        {links.length === 0 ? (
          <div className="card border-dashed border-2 border-primary-200 bg-white/50 p-12 text-center text-primary-400"><p>لا توجد روابط بعد</p></div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {links.map((l) => (
              <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="card card-hover p-5 flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </span>
                <div className="min-w-0">
                  <span className="font-bold text-primary-950 block group-hover:text-primary-600 transition-colors">{l.title}</span>
                  {l.description && <span className="text-sm text-primary-700/60 leading-relaxed">{l.description}</span>}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
