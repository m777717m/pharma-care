'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * حاوية تمرير أفقي:
 * - جوال: كرتان في الشاشة، سحب باللمس فقط (بدون أسهم)
 * - تابلت: أربعة كروت
 * - ديسكتوب: ستة كروت + أسهم جانبية
 * - مؤشرات نقاط تحت المحتوى تبيّن عدد المجموعات والموضع الحالي
 */
export default function HorizontalScroller({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(0);
  const [activePage, setActivePage] = useState(0);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  function recalc() {
    const el = trackRef.current;
    if (!el) return;

    // نستخدم ceil مع هامش بسيط حتى لا تُحتسب صفحة إضافية بسبب كسور البكسل
    const pages = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.02));
    setPageCount(pages);

    // الصفحة الحالية بناءً على موضع التمرير (مع دعم RTL حيث scrollLeft سالب)
    const offset = Math.abs(el.scrollLeft);
    setActivePage(Math.min(pages - 1, Math.round(offset / el.clientWidth)));

    const maxScroll = el.scrollWidth - el.clientWidth - 1;
    setCanRight(offset < maxScroll);
    setCanLeft(offset > 1);
  }

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    recalc();
    el.addEventListener('scroll', recalc, { passive: true });
    window.addEventListener('resize', recalc);
    return () => {
      el.removeEventListener('scroll', recalc);
      window.removeEventListener('resize', recalc);
    };
  }, [children]);

  function scrollByPage(direction: 'next' | 'prev') {
    const el = trackRef.current;
    if (!el) return;
    // في RTL يكون اتجاه التمرير معكوساً
    const delta = el.clientWidth * (direction === 'next' ? -1 : 1);
    el.scrollBy({ left: delta, behavior: 'smooth' });
  }

  function goToPage(index: number) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: -index * el.clientWidth, behavior: 'smooth' });
  }

  return (
    <div className="relative">
      {/* السهم الأيمن (السابق في RTL) - ديسكتوب فقط */}
      <button
        type="button"
        onClick={() => scrollByPage('prev')}
        disabled={!canLeft}
        aria-label="السابق"
        className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white text-primary-600 shadow-lift border border-primary-100 hover:bg-primary-50 hover:text-primary-700 disabled:opacity-0 disabled:pointer-events-none transition-all"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* السهم الأيسر (التالي في RTL) - ديسكتوب فقط */}
      <button
        type="button"
        onClick={() => scrollByPage('next')}
        disabled={!canRight}
        aria-label="التالي"
        className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white text-primary-600 shadow-lift border border-primary-100 hover:bg-primary-50 hover:text-primary-700 disabled:opacity-0 disabled:pointer-events-none transition-all"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* مسار التمرير */}
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide -mx-4 px-4 pb-2"
      >
        {children}
      </div>

      {/* مؤشرات النقاط */}
      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goToPage(i)}
              aria-label={`المجموعة ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activePage ? 'w-7 bg-primary-500' : 'w-2 bg-primary-200 hover:bg-primary-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
