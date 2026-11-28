import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {AFTER_PHOTO_IDS, BEFORE_PHOTO_IDS, driveImage} from '../data/beforeAfter';
import {SectionHeading} from './SectionHeading';

type Phase = 'before' | 'after';

const PHASES: Record<Phase, {label: string; title: string; note: string; ids: string[]}> = {
  before: {
    label: 'Trước',
    title: 'Trước khi mở rộng đường',
    note: 'Tuyến đường trước khi Nhân dân hiến đất, góp kinh phí mở rộng.',
    ids: BEFORE_PHOTO_IDS,
  },
  after: {
    label: 'Sau',
    title: 'Sau khi công trình hoàn thành',
    note: 'Tuyến đường sau khi mở rộng, trồng cây xanh và chỉnh trang cảnh quan.',
    ids: AFTER_PHOTO_IDS,
  },
};

const INITIAL_COUNT = 8;

export const BeforeAfterSection: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('before');
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const touchX = useRef<number | null>(null);

  const current = PHASES[phase];
  const visibleIds = expanded ? current.ids : current.ids.slice(0, INITIAL_COUNT);

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + current.ids.length) % current.ids.length)),
    [current.ids.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [openIndex, step]);

  const switchPhase = (next: Phase) => {
    setPhase(next);
    setExpanded(false);
  };

  return (
    <section id="truoc-sau" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="Trước và sau"
            subtitle="Hình ảnh tuyến đường Nguyễn Thị Lầu trước khi mở rộng và sau khi công trình hoàn thành."
          />
          <div role="tablist" aria-label="Chọn giai đoạn" className="inline-flex self-start rounded-full bg-[#EDF2F9] p-1">
            {(Object.keys(PHASES) as Phase[]).map((key) => {
              const active = phase === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="truoc-sau-grid"
                  onClick={() => switchPhase(key)}
                  className={`min-h-[44px] rounded-full px-6 text-sm font-extrabold uppercase tracking-wider transition-colors ${
                    active
                      ? key === 'before'
                        ? 'bg-[#57534E] text-white'
                        : 'bg-[#0B4EA2] text-white'
                      : 'text-[#44403C] hover:text-[#0B4EA2]'
                  }`}
                >
                  {PHASES[key].label}
                  <span className="ml-1.5 font-semibold opacity-75">({PHASES[key].ids.length})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              phase === 'before' ? 'bg-[#E7E5E4] text-[#44403C]' : 'bg-[#FFC107] text-[#0A2E5C]'
            }`}
          >
            {current.title}
          </span>
          <span className="hidden text-sm text-[#57534E] sm:inline">{current.note}</span>
        </div>

        <ul id="truoc-sau-grid" role="tabpanel" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visibleIds.map((id, i) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Xem ảnh ${current.label.toLowerCase()} số ${i + 1}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4EAF3] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0B4EA2]"
              >
                <img
                  src={driveImage(id, 600)}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    phase === 'before' ? 'saturate-[0.85]' : ''
                  }`}
                />
                <span
                  className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                    phase === 'before' ? 'bg-[#44403C]/85 text-white' : 'bg-[#0B4EA2]/90 text-white'
                  }`}
                >
                  {current.label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {current.ids.length > INITIAL_COUNT ? (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#0B4EA2] px-6 text-sm font-semibold text-[#0B4EA2] transition-colors hover:bg-[#EEF5FF]"
            >
              {expanded ? 'Thu gọn' : `Xem tất cả ${current.ids.length} ảnh`}
            </button>
          </div>
        ) : null}
      </div>

      {openIndex !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3" onClick={() => setOpenIndex(null)}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} – ảnh ${openIndex + 1}/${current.ids.length}`}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center outline-none"
          >
            <img
              key={current.ids[openIndex]}
              src={driveImage(current.ids[openIndex], 1600)}
              alt={`${current.title} – ảnh ${openIndex + 1}`}
              referrerPolicy="no-referrer"
              // Show the already-cached small thumbnail while the large image loads.
              style={{
                backgroundImage: `url("${driveImage(current.ids[openIndex], 600)}")`,
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
              className="max-h-[80vh] min-h-[200px] w-auto min-w-[260px] max-w-full rounded-lg object-contain"
            />
            <p className="mt-3 text-sm text-white/90">
              <span className="font-bold uppercase">{current.label}</span> · {openIndex + 1}/{current.ids.length}
            </p>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Đóng"
              className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Ảnh trước"
              className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Ảnh tiếp theo"
              className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
};
