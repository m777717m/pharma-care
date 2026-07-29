import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      {/* علامة مائية: نجمة الشعار مكبّرة بشفافية خفيفة كطابع بصري مميّز */}
      <div className="pointer-events-none absolute -top-20 -left-24 md:left-auto md:-right-32 w-[30rem] h-[30rem] opacity-[0.06]">
        <Image src="/logo.png" alt="" fill className="object-contain" priority />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-[auto,1fr] gap-8 md:gap-12 items-center">
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-400/20 blur-2xl rounded-full" />
              <Image
                src="/logo.png"
                alt="تجمع الجوف الصحي"
                width={200}
                height={180}
                className="relative h-32 md:h-44 w-auto"
                priority
              />
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="eyebrow justify-center md:justify-start">قسم الرعاية الصيدلانية · تجمع الجوف الصحي</p>
            <h1 className="font-display text-4xl md:text-6xl font-black text-primary-950 leading-[1.1] mb-5">
              دواءٌ صحيح،
              <br />
              <span className="text-primary-500">لكل مريض.</span>
            </h1>
            <p className="text-lg text-primary-700/75 leading-relaxed max-w-xl mx-auto md:mx-0">
              مرجعٌ تعليمي وتثقيفي للممارسين الصحيين والمجتمع، يجمع المحتوى الموثوق حول
              الاستخدام الأمثل والآمن للأدوية في مكانٍ واحد.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
              <a href="#videos" className="btn-primary">تصفّح المحتوى</a>
              <a href="#contact" className="btn-outline">تواصل مع القسم</a>
            </div>
          </div>
        </div>
      </div>

      {/* شريط فاصل رفيع بتدرّج المحيط */}
      <div className="h-1 bg-ocean" />
    </section>
  );
}
