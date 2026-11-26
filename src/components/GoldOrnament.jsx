import React from 'react';

/**
 * Delicate Mughal-inspired arch and floral motif section divider
 * Antique Gold inline SVG with hairline tapered dividers
 */
export function GoldOrnament({ className = '', style = {} }) {
  return (
    <div className={`gold-ornament ${className}`} style={style} aria-hidden="true">
      <div className="gold-ornament-line" />
      <svg
        className="gold-ornament-icon"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Mughal multi-foil arch and floral crest */}
        <path
          d="M18 4C18 7.5 13.5 10 13.5 14C13.5 17.5 15.5 19 18 21C20.5 19 22.5 17.5 22.5 14C22.5 10 18 7.5 18 4Z"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Soft floral petals */}
        <path
          d="M18 21V32"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <path
          d="M12 26C14 26 16 28 18 32C20 28 22 26 24 26"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
        <circle cx="18" cy="14" r="1.5" fill="currentColor" opacity="0.8" />
        <circle cx="18" cy="4" r="1" fill="currentColor" />
        <circle cx="7" cy="18" r="0.8" fill="currentColor" opacity="0.6" />
        <circle cx="29" cy="18" r="0.8" fill="currentColor" opacity="0.6" />
      </svg>
      <div className="gold-ornament-line flip" />
    </div>
  );
}

export default GoldOrnament;
