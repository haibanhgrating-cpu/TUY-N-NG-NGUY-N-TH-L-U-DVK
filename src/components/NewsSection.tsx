import React from 'react';
import {CalendarDays} from 'lucide-react';
import type {NewsItem} from '../data/siteExtras';
import {SectionHeading} from './SectionHeading';

interface NewsSectionProps {
  items: NewsItem[];
}

export const NewsSection: React.FC<NewsSectionProps> = ({items}) => (
  <section id="tin-tuc" className="scroll-mt-28 bg-white">
    <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:py-20">
      <SectionHeading title="Tin tức – Sự kiện" subtitle="Các mốc hoạt động chính của mô hình trên tuyến đường Nguyễn Thị Lầu." />

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE4EF] bg-white shadow-sm transition-shadow hover:shadow-[0_12px_28px_rgba(11,78,162,0.14)]"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#E4EAF3]">
              <img
                src={item.image}
                alt=""
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#B7791F]">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {item.dateLabel}
              </p>
              <h3 className="mt-2 text-base font-bold leading-snug text-[#0B4EA2]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
