import React from 'react';

/**
 * Hand-written inline SVG icons used on the landing page and shared chrome
 * (header/footer). Kept deliberately tiny so the landing chunk carries no
 * icon library. No icon fonts: nothing here depends on a network request.
 */
type IconProps = React.SVGProps<SVGSVGElement> & { size?: number | string };

const base = (size: number | string): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
});

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ size = 22, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 22, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
