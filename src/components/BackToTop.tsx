import React, {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;
  return (
    <a
      href="#top"
      aria-label="Lên đầu trang"
      className="no-print fixed bottom-24 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0B4EA2] shadow-lg ring-1 ring-[#C7D3E4] transition-colors hover:bg-[#EEF5FF] sm:bottom-28"
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
};
