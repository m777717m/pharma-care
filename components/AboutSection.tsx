type About = {
  vision: string;
  mission: string;
  goals: string;
  services: string;
};

const items: { key: keyof About; title: string; icon: string }[] = [
  { key: 'vision', title: 'الرؤية', icon: '🔭' },
  { key: 'mission', title: 'الرسالة', icon: '🎯' },
  { key: 'goals', title: 'الأهداف', icon: '📈' },
  { key: 'services', title: 'الخدمات المقدمة', icon: '💊' },
];

export default function AboutSection({ about }: { about: About }) {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-950 to-primary-900 text-white py-20">
      <div className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4">
        <span className="inline-block text-xs font-bold tracking-wide text-primary-200 bg-primary-800/60 rounded-full px-4 py-1.5 mb-4">
          من نحن
        </span>
        <h2 className="text-2xl md:text-3xl font-bold mb-10">عن الرعاية الصيدلانية</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((item) => (
            <div key={item.key} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <h3 className="text-lg font-bold text-primary-200 mb-3 flex items-center gap-2">
                <span>{item.icon}</span> {item.title}
              </h3>
              <p className="text-primary-50/85 whitespace-pre-line leading-relaxed text-sm md:text-base">
                {about[item.key] || '—'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
