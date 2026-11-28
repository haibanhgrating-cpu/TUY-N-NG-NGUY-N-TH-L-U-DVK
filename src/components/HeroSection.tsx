import React, {useEffect, useState} from 'react';
import {QrCode, Trees} from 'lucide-react';
import type {RouteSiteContent} from '../utils/contentSchema';

interface HeroSectionProps {
  content: RouteSiteContent;
  onFocusQr: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({content, onFocusQr}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setHeroImgFailed(false);
  }, [content.heroImage]);

  return (
    <section id="gioi-thieu" className="no-print scroll-mt-20 border-b border-[#E6E1D6] bg-[#FBF9F5]">
      <div className="mx-auto max-w-[1320px] px-6 py-10 lg:py-14">
        {/* Operational Civic Ribbon */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#E6E1D6] pb-4 text-xs font-medium tracking-wide text-[#57534E]">
          <span className="font-semibold text-[#14532D]">{content.ribbonItems[0]}</span>
          <span aria-hidden="true">·</span>
          <span>{content.ribbonItems[1]}</span>
          <span aria-hidden="true">·</span>
          <span>{content.ribbonItems[2]}</span>
        </div>

        {/* Ceremonial Editorial Header */}
        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1
              className="font-editorial font-semibold tracking-tight text-[#1C1917]"
              style={{
                fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              {content.siteTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={onFocusQr}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>Mở trên điện thoại bằng QR</span>
            </button>
            <a
              href="#thong-tin-tuyen-duong"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#D6CEBE] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Xem thông tin tuyến đường
            </a>
          </div>
        </div>

        {/* Featured 16:9 Architectural / Street Photography */}
        <figure className="mt-8">
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-2xl border border-[#E6E1D6] bg-[#EBE6DF]">
            {!heroImgFailed ? (
              <img
                src={content.heroImage}
                alt={content.heroCaption || content.siteTitle}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3EFE6] to-[#E6E1D6] p-8 text-center">
                <Trees className="h-12 w-12 text-[#14532D]" aria-hidden="true" />
                <p className="font-editorial text-lg font-medium text-[#1C1917]">
                  {content.siteTitle}
                </p>
              </div>
            )}
          </div>
          <figcaption className="mt-3 font-editorial text-xs italic text-[#57534E]">
            {content.heroCaption}
          </figcaption>
        </figure>

        {/* Opening Editorial Lead with Drop Cap */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E6E1D6] pt-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="max-w-2xl text-base leading-[1.8] text-[#292524] sm:text-lg first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#14532D]">
              {content.leadParagraph}
            </p>
          </div>

          <aside className="flex flex-col justify-between border-t border-[#E6E1D6] pt-4 text-sm text-[#57534E] lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#854D0E]">
                {content.goalHeading}
              </p>
              <p className="mt-2 leading-relaxed text-[#292524]">
                {content.goalSummary}
              </p>
            </div>
            <p className="mt-4 text-xs text-[#57534E]">
              {content.goalFooterNote}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};
