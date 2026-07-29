'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Item = { id: string; sort_order: number };

/**
 * قائمة قابلة لإعادة الترتيب:
 * - ديسكتوب: سحب وإفلات
 * - جوال: أزرار سهم لأعلى/لأسفل
 * يحفظ حقل sort_order في الجدول المحدد.
 */
export default function ReorderableList<T extends Item>({
  items,
  table,
  onReordered,
  renderItem,
}: {
  items: T[];
  table: string;
  onReordered: (next: T[]) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
}) {
  const supabase = createClient();
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  async function persist(next: T[]) {
    onReordered(next);
    setSaving(true);
    // حدّث sort_order لكل عنصر حسب موضعه الجديد
    await Promise.all(
      next.map((it, i) => supabase.from(table).update({ sort_order: i }).eq('id', it.id))
    );
    setSaving(false);
  }

  function move(from: number, to: number) {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    persist(next);
  }

  function handleDrop() {
    if (dragIndex === null || overIndex === null) return;
    move(dragIndex, overIndex);
    setDragIndex(null);
    setOverIndex(null);
  }

  return (
    <div className="space-y-3">
      {saving && <p className="text-xs text-primary-500">جاري حفظ الترتيب...</p>}
      {items.map((item, i) => (
        <div
          key={item.id}
          draggable
          onDragStart={() => setDragIndex(i)}
          onDragOver={(e) => {
            e.preventDefault();
            setOverIndex(i);
          }}
          onDragEnd={handleDrop}
          onDrop={handleDrop}
          className={`flex items-stretch gap-2 transition-all ${
            dragIndex === i ? 'opacity-40' : ''
          } ${overIndex === i && dragIndex !== null && dragIndex !== i ? 'ring-2 ring-primary-400 rounded-2xl' : ''}`}
        >
          {/* مقبض السحب + أزرار الترتيب */}
          <div className="flex flex-col items-center justify-center gap-1 shrink-0">
            {/* أزرار الأسهم - جوال */}
            <button
              onClick={() => move(i, i - 1)}
              disabled={i === 0}
              aria-label="تحريك لأعلى"
              className="lg:hidden w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center disabled:opacity-30 active:bg-primary-100"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
            </button>

            {/* مقبض السحب - ديسكتوب */}
            <div className="hidden lg:flex flex-1 items-center cursor-grab active:cursor-grabbing text-primary-300 hover:text-primary-500 px-1" title="اسحب لإعادة الترتيب">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></svg>
            </div>

            <button
              onClick={() => move(i, i + 1)}
              disabled={i === items.length - 1}
              aria-label="تحريك لأسفل"
              className="lg:hidden w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center disabled:opacity-30 active:bg-primary-100"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>

          {/* محتوى العنصر */}
          <div className="flex-1 min-w-0">{renderItem(item, i)}</div>
        </div>
      ))}
    </div>
  );
}
