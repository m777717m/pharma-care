'use client';

import { useEffect, useRef, useState } from 'react';

export default function AboutCard({ title, num, content }: { title: string; num: string; content: string }) {
  const [expanded, setExpanded] = useState(false);
  const [needsToggle, setNeedsToggle] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    function check() { if (el) setNeedsToggle(el.scrollHeight > el.clientHeight + 4); }
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [content]);

  return (
    <div className="bg-white/[0.07] border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/[0.11] transition-colors">
      <div className="flex items-baseline gap-3 mb-3">
        <span className="font-display text-sm font-bold text-primary-300/70 tabular-nums">{num}</span>
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      </div>
      <p ref={textRef} className={`text-primary-50/80 whitespace-pre-line leading-relaxed text-sm transition-all ${expanded ? '' : 'line-clamp-4'}`}>
        {content || '—'}
      </p>
      {needsToggle && (
        <button onClick={() => setExpanded(!expanded)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary-200 hover:text-white transition-colors">
          {expanded ? 'عرض أقل' : 'قراءة المزيد'}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      )}
    </div>
  );
}
