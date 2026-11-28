import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

/** Uppercase section title with a short gold underline. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({title, subtitle, light, center}) => (
  <div className={center ? 'text-center' : ''}>
    <h2
      className={`text-xl font-extrabold uppercase tracking-wide sm:text-2xl ${light ? 'text-white' : 'text-[#0B4EA2]'}`}
    >
      {title}
    </h2>
    <span
      aria-hidden="true"
      className={`mt-2 block h-1 w-14 rounded-full bg-[#FFC107] ${center ? 'mx-auto' : ''}`}
    />
    {subtitle ? (
      <p className={`mt-3 max-w-2xl text-sm sm:text-base ${center ? 'mx-auto' : ''} ${light ? 'text-white/80' : 'text-[#57534E]'}`}>
        {subtitle}
      </p>
    ) : null}
  </div>
);
