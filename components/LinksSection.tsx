type Link = {
  id: string;
  title: string;
  url: string;
  description: string | null;
};

export default function LinksSection({ links }: { links: Link[] }) {
  return (
    <section id="links" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="section-title">روابط خارجية مفيدة</h2>
      <p className="section-subtitle">مصادر ومراجع طبية وصيدلانية موثوقة</p>

      {links.length === 0 ? (
        <p className="text-gray-500">لا توجد روابط مضافة حالياً.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-4 flex flex-col gap-1 hover:border-primary-300"
            >
              <span className="font-semibold text-primary-700">{l.title}</span>
              {l.description && <span className="text-sm text-gray-600">{l.description}</span>}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
