import React from 'react';

interface BrandMonogramProps {
  className?: string;
}

export const BrandMonogram: React.FC<BrandMonogramProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Chamfered architectural outer frame */}
    <path
      d="M6 1.5H34L38.5 6V34L34 38.5H6L1.5 34V6L6 1.5Z"
      fill="var(--bg-surface)"
      stroke="var(--border-strong)"
      strokeWidth="1.25"
    />
    {/* Precision 'M' geometry */}
    <path
      d="M9.5 27.5V12.5L16.25 21L23 12.5V27.5"
      stroke="var(--ink-primary)"
      strokeWidth="2.3"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    {/* Precision 'I' pillar in electric lime */}
    <path
      d="M29.5 12.5V27.5"
      stroke="var(--accent-lime)"
      strokeWidth="2.5"
      strokeLinecap="square"
    />
    {/* Calibration corner notch */}
    <path
      d="M28 12.5H31"
      stroke="var(--accent-lime)"
      strokeWidth="1.6"
      strokeLinecap="square"
    />
  </svg>
);
