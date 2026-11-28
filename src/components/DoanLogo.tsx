import React, {useState} from 'react';
import {ORGANIZATION_NAME} from '../data/siteExtras';

/** Đặt file logo tại public/logo-doan.png. Nếu chưa có file, hiện huy hiệu chữ "ĐTN". */
export const LOGO_SRC = '/logo-doan.png';

interface DoanLogoProps {
  size?: number;
  className?: string;
}

export const DoanLogo: React.FC<DoanLogoProps> = ({size = 44, className = ''}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        style={{width: size, height: size}}
        className={`flex shrink-0 items-center justify-center rounded-full bg-[#0B4EA2] text-sm font-extrabold tracking-tight text-[#FFD54A] ring-2 ring-[#FFD54A]/60 ${className}`}
      >
        ĐTN
      </span>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt={`Logo ${ORGANIZATION_NAME}`}
      width={size}
      height={size}
      onError={() => setFailed(true)}
      style={{width: size, height: size}}
      className={`shrink-0 object-contain ${className}`}
    />
  );
};
