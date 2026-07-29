import AboutCard from './AboutCard';

type About = { vision: string; mission: string; goals: string; services: string };

const items: { key: keyof About; title: string; num: string }[] = [
  { key: 'vision', title: 'الرؤية', num: '01' },
  { key: 'mission', title: 'الرسالة', num: '02' },
  { key: 'goals', title: 'الأهداف', num: '03' },
  { key: 'services', title: 'الخدمات المقدمة', num: '04' },
];

export default function AboutSection({ about }: { about: About }) {
  return (
    <section id="about" className="relative overflow-hidden bg-ocean text-white py-20">
      {/* علامة مائية من الشعار */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4">
        <p className="eyebrow text-primary-200 before:bg-primary-300">من نحن</p>
        <h2 className="font-display text-2xl md:text-4xl font-extrabold mb-10 tracking-tight">عن قسم الرعاية الصيدلانية</h2>
        <div className="grid md:grid-cols-2 gap-5 items-start">
          {items.map((item) => (
            <AboutCard key={item.key} title={item.title} num={item.num} content={about[item.key]} />
          ))}
        </div>
      </div>
    </section>
  );
}
