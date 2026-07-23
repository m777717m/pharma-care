'use client';

import { useEffect, useRef, useState } from 'react';

export default function AboutCard({
  title,
  icon,
  content,
}: {
  title: string;
  icon: string;
  content: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [needsToggle, setNeedsToggle] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  // إظهار زر "المزيد" فقط إذا كان النص فعلاً أطول من أربعة أسطر
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    function check() {
      if (!el) return;
      setNeedsToggle(el.scrollHeight > el.clientHeight + 4);
    }

    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [content]);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
      <h3 className="text-lg font-bold text-primary-200 mb-3 flex items-center gap-2">
        <span>{icon}</span> {title}
      </h3>

      <p
        ref={textRef}
        className={`text-primary-50/85 whitespace-pre-line leading-relaxed text-sm transition-all ${
          expanded ? '' : 'line-clamp-4'
        }`}
      >
        {content || '—'}
      </p>

      {needsToggle && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary-200 hover:text-white transition-colors"
        >
          {expanded ? 'عرض أقل' : 'المزيد'}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      )}
    </div>
  );
}
