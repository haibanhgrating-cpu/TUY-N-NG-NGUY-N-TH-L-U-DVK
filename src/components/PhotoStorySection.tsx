import React, {useEffect, useState} from 'react';
import {Expand, Image as ImageIcon, X} from 'lucide-react';
import type {PhotoStoryItem} from '../data/routeData';
import {RevealSection} from './RevealSection';

interface PhotoStorySectionProps {
  photoStories: PhotoStoryItem[];
}

export const PhotoStorySection: React.FC<PhotoStorySectionProps> = ({photoStories}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<PhotoStoryItem | null>(null);

  useEffect(() => {
    setFailedImages({});
  }, [photoStories]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="hinh-anh-thuc-te"
      className="no-print scroll-mt-28 border-b border-[#DCE4EF] bg-[#F7F9FC]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:py-20">
        <RevealSection>
          <div className="flex flex-col gap-3 border-b border-[#DCE4EF] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B4EA2]">
                Phần II · Hình ảnh &amp; Nội dung thực tế
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
                Diện mạo tuyến đường xanh qua từng góc phố
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#57534E]">
              Ghi nhận cảnh quan cây xanh, hạ tầng văn minh và tinh thần chung tay của cộng đồng dân cư trên tuyến đường Nguyễn Thị Lầu.
            </p>
          </div>
        </RevealSection>

        <div className="mt-12 space-y-14">
          {photoStories.map((story, idx) => {
            const isReversed = idx % 2 === 1;
            const imgFailed = Boolean(failedImages[story.id]);

            return (
              <RevealSection key={story.id} delay={idx * 0.06}>
                <article
                  className="grid grid-cols-1 items-center gap-8 border-b border-[#DCE4EF] pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
                >
                <div className={isReversed ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'}>
                  <figure>
                    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE4EF] bg-[#E4EAF3]">
                      {!imgFailed ? (
                        <>
                          <img
                            src={story.image}
                            alt={story.alt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({...prev, [story.id]: true}))
                            }
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <button
                            type="button"
                            onClick={() => setLightboxItem(story)}
                            aria-label={`Phóng to ${story.figureNumber}: ${story.title}`}
                            className="absolute right-3 bottom-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1C1917]/80 px-3 py-2 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-[#1C1917]"
                          >
                            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Xem ảnh lớn</span>
                          </button>
                        </>
                      ) : (
                        <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 p-6 text-center">
                          <ImageIcon className="h-8 w-8 text-[#57534E]" aria-hidden="true" />
                          <p className="text-sm font-medium text-[#1C1917]">{story.title}</p>
                        </div>
                      )}
                    </div>
                    <figcaption className="mt-2.5 font-editorial text-xs italic text-[#57534E]">
                      {story.caption}
                    </figcaption>
                  </figure>
                </div>

                <div className={isReversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'}>
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#B7791F]">
                    <span>{story.figureNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.subtitle}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1C1917] sm:text-3xl">
                    {story.title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.75] text-[#44403C]">
                    {story.body}
                  </p>
                </div>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </div>

      {/* Lightbox Dialog */}
      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#DCE4EF] bg-[#F7F9FC] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#DCE4EF] pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0B4EA2]">
                  {lightboxItem.figureNumber}
                </p>
                <h3 id="lightbox-title" className="font-editorial text-lg font-semibold text-[#1C1917]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Đóng xem ảnh phóng to"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#E4EAF3] hover:text-[#1C1917]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl bg-[#E4EAF3]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <p className="mt-3 font-editorial text-xs italic text-[#57534E]">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
};
