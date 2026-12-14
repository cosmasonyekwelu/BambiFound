import React from 'react';

/**
 * BambiFound logo: inline SVG mark + live-text wordmark.
 * The mark has fixed intrinsic dimensions so the header never shifts.
 */
export const LogoMark: React.FC<{ size?: number; className?: string }> = ({ size = 28, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <rect width="32" height="32" rx="8" fill="#14281D" />
    <path
      d="M6.5 19.5C9 13.2 14.6 9.6 25.5 9.5c-2.4 6.6-8 10.4-19 10z"
      fill="#D6A57B"
    />
    <path d="M6.5 19.5C9 13.2 14.6 9.6 25.5 9.5c-6.6 1.8-12.6 5.2-19 10z" fill="#E9C9A6" />
    <circle cx="14.6" cy="15.3" r="2.6" fill="#14281D" />
  </svg>
);

export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <LogoMark />
    <span className="font-sans text-[19px] font-bold leading-none tracking-[-0.02em] text-forest-deep">
      Bambi<span className="text-[#2F6B48]">Found</span>
    </span>
  </span>
);
