import React from 'react';

interface TopBarProps {
  onFocusQr: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({onFocusQr}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E6E1D6] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-editorial text-xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          Dân vận số
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <a
            href="#thong-tin-tuyen-duong"
            className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            Thông tin
          </a>
          <a
            href="#ban-do-lo-trinh"
            className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            Bản đồ lộ trình
          </a>
          <a
            href="#hinh-anh-thuc-te"
            className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            Hình ảnh
          </a>
          <a
            href="#to-chuc-phu-trach"
            className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            Tổ chức phụ trách
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onFocusQr}
            className="min-h-[42px] rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            Quét mã QR
          </button>
        </div>
      </div>
    </header>
  );
};
