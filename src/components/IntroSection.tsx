import React, {useEffect, useState} from 'react';
import {ArrowRight, Trees} from 'lucide-react';
import type {RouteSiteContent} from '../utils/contentSchema';
import {SectionHeading} from './SectionHeading';

interface IntroSectionProps {
  content: RouteSiteContent;
}

export const IntroSection: React.FC<IntroSectionProps> = ({content}) => {
  const [imgFailed, setImgFailed] = useState(false);
  useEffect(() => setImgFailed(false), [content.heroImage]);

  return (
    <section id="gioi-thieu" className="scroll-mt-28 bg-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
        <figure className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E4EAF3] shadow-[0_12px_32px_rgba(11,78,162,0.14)]">
            {!imgFailed ? (
              <img
                src={content.heroImage}
                alt={content.heroCaption || content.siteTitle}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Trees className="h-12 w-12 text-[#0B4EA2]" aria-hidden="true" />
              </div>
            )}
            <span className="absolute left-4 top-4 rounded-full bg-[#0B4EA2] px-3 py-1 text-xs font-bold text-white">
              {content.ribbonItems[2]}
            </span>
          </div>
          <figcaption className="mt-3 text-xs italic text-[#57534E]">{content.heroCaption}</figcaption>
        </figure>

        <div className="lg:col-span-7">
          <SectionHeading title="Giới thiệu" />
          <p className="mt-6 text-base leading-[1.85] text-[#292524] sm:text-lg">{content.leadParagraph}</p>

          <div className="mt-8 rounded-2xl border-l-4 border-[#FFC107] bg-[#EEF5FF] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B7791F]">{content.goalHeading}</p>
            <p className="mt-2 leading-relaxed text-[#1C1917]">{content.goalSummary}</p>
            <p className="mt-3 text-xs font-medium text-[#0B4EA2]">{content.goalFooterNote}</p>
          </div>

          <a
            href="#thong-tin-tuyen-duong"
            className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFC107] px-6 py-2.5 text-sm font-bold text-[#0A2E5C] transition-colors hover:bg-[#FFB300]"
          >
            Xem thông tin tuyến đường
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
