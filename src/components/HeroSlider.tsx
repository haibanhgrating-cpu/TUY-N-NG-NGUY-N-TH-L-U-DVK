import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, QrCode} from 'lucide-react';
import type {RouteSiteContent} from '../utils/contentSchema';

interface HeroSliderProps {
  content: RouteSiteContent;
  onFocusQr: () => void;
}

interface Slide {
  image: string;
  title: string;
  caption: string;
}

const AUTOPLAY_MS = 6000;

export const HeroSlider: React.FC<HeroSliderProps> = ({content, onFocusQr}) => {
  const slides = useMemo<Slide[]>(() => {
    const list: Slide[] = [
      {image: content.heroImage, title: content.siteTitle, caption: content.heroCaption},
      ...content.photoStories.map((s) => ({image: s.image, title: s.title, caption: s.caption})),
      {image: content.kioskImage, title: 'Bảng thông tin mã QR đầu tuyến', caption: content.kioskCaption},
    ];
    return list.filter((s) => Boolean(s.image));
  }, [content]);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || reducedMotion || slides.length < 2) return;
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reducedMotion, slides.length, go]);

  useEffect(() => {
    if (index >= slides.length) setIndex(0);
  }, [slides.length, index]);

  const current = slides[index] ?? slides[0];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Hình ảnh tuyến đường"
      className="no-print relative overflow-hidden bg-[#0A2E5C]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[62vh] min-h-[380px] max-h-[640px] w-full">
        {slides.map((slide, i) => (
          <img
            key={`${slide.image}-${i}`}
            src={slide.image}
            alt={i === index ? slide.caption || slide.title : ''}
            aria-hidden={i === index ? undefined : true}
            referrerPolicy="no-referrer"
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#06244A]/90 via-[#06244A]/35 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1320px] px-5 pb-14 sm:px-6 sm:pb-16">
            <p className="inline-block rounded-full bg-[#FFC107] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0A2E5C]">
              {content.ribbonItems[0]}
            </p>
            <h1
              className="mt-3 max-w-4xl font-editorial font-semibold text-white"
              style={{fontSize: 'clamp(1.75rem, 4.2vw, 3.25rem)', lineHeight: 1.15, textWrap: 'balance'}}
            >
              {index === 0 ? content.siteTitle : current?.title}
            </h1>
            {current?.caption ? (
              <p className="mt-3 hidden max-w-3xl text-sm text-white/85 sm:block sm:text-base" aria-live="polite">
                {current.caption}
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#gioi-thieu"
                className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0B4EA2] transition-colors hover:bg-[#EEF5FF]"
              >
                Tìm hiểu mô hình
              </a>
              <button
                type="button"
                onClick={onFocusQr}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <QrCode className="h-4 w-4" aria-hidden="true" />
                Mở trên điện thoại
              </button>
            </div>
          </div>
        </div>

        {slides.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ảnh trước"
              className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50 sm:flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50 sm:flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ảnh ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all ${i === index ? 'w-7 bg-[#FFC107]' : 'w-2.5 bg-white/60 hover:bg-white'}`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
};
