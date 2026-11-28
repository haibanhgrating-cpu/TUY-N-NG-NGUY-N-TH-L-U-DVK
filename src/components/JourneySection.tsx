import React, {useEffect, useRef, useState} from 'react';
import {X} from 'lucide-react';
import type {PhotoStoryItem} from '../data/routeData';
import {SectionHeading} from './SectionHeading';

interface JourneySectionProps {
  photoStories: PhotoStoryItem[];
}

/** Grid of photo cards with title overlays; clicking opens the full story. */
export const JourneySection: React.FC<JourneySectionProps> = ({photoStories}) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const opened = photoStories.find((s) => s.id === openId) ?? null;

  useEffect(() => {
    if (!opened) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    document.addEventListener('keydown', onKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [opened]);

  return (
    <section id="hanh-trinh" className="scroll-mt-28 bg-[#EDF2F9]">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:py-20">
        <SectionHeading
          title="Hành trình đổi thay"
          subtitle="Hình ảnh thực tế tuyến đường Nguyễn Thị Lầu từ năm 2022 đến nay. Bấm vào từng ảnh để xem chi tiết."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photoStories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setOpenId(story.id)}
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#E4EAF3] text-left shadow-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0B4EA2]"
            >
              <img
                src={story.image}
                alt={story.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#06244A]/85 via-[#06244A]/20 to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#FFC107] px-2.5 py-0.5 text-xs font-bold text-[#0A2E5C]">
                {story.figureNumber}
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#FFD54A]">
                  {story.subtitle}
                </span>
                <span className="mt-1 block text-lg font-bold leading-snug text-white">{story.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {opened ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpenId(null)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="journey-dialog-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl outline-none"
          >
            <div className="relative">
              <img
                src={opened.image}
                alt={opened.alt}
                referrerPolicy="no-referrer"
                className="max-h-[55vh] w-full rounded-t-2xl object-cover"
              />
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Đóng"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B7791F]">
                {opened.figureNumber} · {opened.subtitle}
              </p>
              <h3 id="journey-dialog-title" className="mt-2 text-xl font-bold text-[#0B4EA2]">
                {opened.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[#292524]">{opened.body}</p>
              <p className="mt-4 text-xs italic text-[#57534E]">{opened.caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
