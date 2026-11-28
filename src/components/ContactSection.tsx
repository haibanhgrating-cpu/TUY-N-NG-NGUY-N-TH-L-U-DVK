import React from 'react';
import {MapPin, Phone, UserRound} from 'lucide-react';
import {CONTACT_PEOPLE, contactMapUrl} from '../data/siteExtras';
import {SectionHeading} from './SectionHeading';

export const ContactSection: React.FC = () => (
  <section id="lien-he" className="no-print scroll-mt-28 bg-white">
    <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:py-16">
      <SectionHeading
        title="Liên hệ ấp"
        subtitle="Bà con cần phản ánh, góp ý về tuyến đường có thể gọi trực tiếp cho Ban ấp."
      />
      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CONTACT_PEOPLE.map((p) => {
          const mapUrl = contactMapUrl(p);
          return (
            <li
              key={p.phone}
              className="flex flex-col gap-5 rounded-2xl border border-[#DCE4EF] bg-[#F7F9FC] p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0B4EA2] text-white">
                <UserRound className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B7791F]">{p.title}</p>
                <p className="text-lg font-bold text-[#1C1917]">{p.name}</p>
                <a
                  href={`tel:${p.phone}`}
                  className="mt-0.5 inline-block text-xl font-extrabold tabular-nums tracking-wide text-[#0B4EA2] hover:underline"
                >
                  {p.phoneDisplay}
                </a>
              </div>
              <div className="flex flex-wrap gap-2 sm:flex-col">
                <a
                  href={`tel:${p.phone}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0B4EA2] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#093F86]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Gọi ngay
                </a>
                {mapUrl ? (
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#0B4EA2] bg-white px-5 text-sm font-semibold text-[#0B4EA2] transition-colors hover:bg-[#EEF5FF]"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Google Maps
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);
