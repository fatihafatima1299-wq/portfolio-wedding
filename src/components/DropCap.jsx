import React from 'react';

/**
 * Gold Decorative Drop Cap
 * Antique Gold calligraphy-inspired initial letter with a soft warm champagne glow
 */
export function DropCap({ letter = 'T' }) {
  return (
    <span
      className="gold-dropcap"
      style={{
        float: 'left',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(3.8rem, 6.5vw, 5.5rem)',
        lineHeight: '0.82',
        paddingTop: '0.12em',
        paddingRight: '0.22em',
        paddingBottom: '0.04em',
        marginRight: '0.12em',
        color: 'var(--color-gold)',
        fontWeight: 400,
        fontStyle: 'normal',
        textShadow: '0 0 18px rgba(230, 211, 168, 0.45), 0 2px 4px rgba(100, 30, 43, 0.15)',
        userSelect: 'none'
      }}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}

export default DropCap;
