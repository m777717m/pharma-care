type Link = {
  id: string;
  title: string;
  url: string;
  description: string | null;
};

export default function LinksSection({ links }: { links: Link[] }) {
  return (
    <section id="links" className="max-w-6xl mx-auto px-4 py-20">
      <span className="section-badge">🔗 مصادر موثوقة</span>
      <h2 className="section-title">روابط خارجية مفيدة</h2>
      <p className="section-subtitle">مراجع طبية وصيدلانية معتمدة للممارسين الصحيين</p>

      {links.length === 0 ? (
        <div className="card p-10 text-center text-primary-400">
          <p className="text-4xl mb-3">🔗</p>
          <p>سيتم إضافة الروابط قريباً</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-5 flex items-start gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                ↗
              </span>
              <div>
                <span className="font-bold text-primary-900 block group-hover:text-primary-600 transition-colors">{l.title}</span>
                {l.description && <span className="text-sm text-slate-500 leading-relaxed">{l.description}</span>}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
