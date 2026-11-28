import React, {useEffect, useState} from 'react';
import {MapPin} from 'lucide-react';
import type {RouteSiteContent} from '../utils/contentSchema';
import {RevealSection} from './RevealSection';

interface RouteInfoSectionProps {
  content: RouteSiteContent;
}

export const RouteInfoSection: React.FC<RouteInfoSectionProps> = ({content}) => {
  const [kioskImgFailed, setKioskImgFailed] = useState(false);

  useEffect(() => {
    setKioskImgFailed(false);
  }, [content.kioskImage]);

  return (
    <section
      id="thong-tin-tuyen-duong"
      className="no-print scroll-mt-20 border-b border-[#E6E1D6] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:py-20">
        {/* Section Header */}
        <RevealSection>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#14532D]">
              Phần I · Thông tin tuyến đường
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Quy mô, tiêu chí và bảng thông tin tuyến đường Nguyễn Thị Lầu
            </h2>
          </div>
        </RevealSection>

        {/* 2-Column Asymmetric Definition Grid + Kiosk Photograph */}
        <RevealSection delay={0.08}>
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <dl className="divide-y divide-[#E6E1D6] border-t border-b border-[#E6E1D6]">
                {content.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#57534E] sm:col-span-4">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium leading-relaxed text-[#1C1917] sm:col-span-8">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Pull Quote (Editorial, hairline top/bottom, no left border) */}
              <blockquote className="mt-8 border-t border-b border-[#E6E1D6] py-6">
                <p className="font-editorial text-xl italic leading-relaxed text-[#1C1917] sm:text-2xl">
                  {content.pullQuote}
                </p>
              </blockquote>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E6E1D6] bg-[#F3EFE6]">
                  {!kioskImgFailed ? (
                    <img
                      src={content.kioskImage}
                      alt={content.kioskCaption || 'Bảng thông tin Dân vận số'}
                      referrerPolicy="no-referrer"
                      onError={() => setKioskImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 p-6 text-center">
                      <MapPin className="h-8 w-8 text-[#14532D]" aria-hidden="true" />
                      <p className="text-sm font-medium text-[#1C1917]">Bảng tin Dân vận số ngoài trời</p>
                    </div>
                  )}
                </div>
                <figcaption className="mt-2.5 font-editorial text-xs italic text-[#57534E]">
                  {content.kioskCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </RevealSection>

        {/* 4 Core Pillars */}
        <RevealSection delay={0.1}>
          <div className="mt-14 border-t border-[#E6E1D6] pt-10">
            <h3 className="font-editorial text-2xl font-semibold text-[#1C1917]">
              Bốn nội dung trọng tâm của tuyến đường xanh
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
              {content.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-[#E6E1D6] pt-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#14532D]">
                      {pillar.index}
                    </span>
                    <h4 className="font-editorial text-lg font-semibold text-[#1C1917]">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
