import React from 'react';

interface MarqueeBannerProps {
  text?: string;
  speed?: 'normal' | 'slow';
  theme?: 'dark' | 'light';
  accentWord?: string;
}

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({
  text = 'AI PRODUCT DEVELOPMENT • GENERATIVE AI • AI SYSTEMS • PRODUCT THINKING • INTELLIGENT AUTOMATION • MALAK SALIH • 2026 •',
  speed = 'normal',
  theme = 'dark',
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`w-full overflow-hidden select-none py-4 border-y ${
        isDark
          ? 'bg-[#111111] text-[#f5f5f2] border-neutral-800'
          : 'bg-[#f4f4f2] text-[#111111] border-neutral-300'
      }`}
      aria-hidden="true"
    >
      <div className={speed === 'slow' ? 'animate-marquee-slow' : 'animate-marquee'}>
        <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] px-4 whitespace-nowrap">
          {text}
        </span>
        <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] px-4 whitespace-nowrap">
          {text}
        </span>
        <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] px-4 whitespace-nowrap">
          {text}
        </span>
        <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] px-4 whitespace-nowrap">
          {text}
        </span>
      </div>
    </div>
  );
};
