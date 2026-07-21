type About = {
  vision: string;
  mission: string;
  goals: string;
  services: string;
};

export default function AboutSection({ about }: { about: About }) {
  return (
    <section id="about" className="bg-primary-800 text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">عن الرعاية الصيدلانية</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-primary-200 mb-2">الرؤية</h3>
            <p className="text-primary-50/90 whitespace-pre-line leading-relaxed">{about.vision}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary-200 mb-2">الرسالة</h3>
            <p className="text-primary-50/90 whitespace-pre-line leading-relaxed">{about.mission}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary-200 mb-2">الأهداف</h3>
            <p className="text-primary-50/90 whitespace-pre-line leading-relaxed">{about.goals}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary-200 mb-2">الخدمات المقدمة</h3>
            <p className="text-primary-50/90 whitespace-pre-line leading-relaxed">{about.services}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
