import React from 'react';

/**
 * CinematicLighting
 * - Ambient off-center champagne and rose radial glows (lamplight feel)
 * - Drifting golden light-leak (slow organic sun through curtain)
 * - Subtle vignette at viewport edges
 * - Fine tactile film grain overlay (opacity ~5%)
 */
export function CinematicLighting() {
  return (
    <>
      {/* Ambient Lamplight Radial Glows (Off-center warmth) */}
      <div
        className="ambient-lighting-glows"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
          overflow: 'hidden'
        }}
        aria-hidden="true"
      >
        {/* Upper right champagne lamplight glow */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-10%',
            width: '65vw',
            height: '65vw',
            maxWidth: '900px',
            maxHeight: '900px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(230, 211, 168, 0.22) 0%, rgba(230, 211, 168, 0.06) 50%, transparent 75%)',
            filter: 'blur(60px)'
          }}
        />

        {/* Lower left dusty rose candle glow */}
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '-15%',
            width: '70vw',
            height: '70vw',
            maxWidth: '1000px',
            maxHeight: '1000px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201, 160, 160, 0.18) 0%, rgba(201, 160, 160, 0.05) 55%, transparent 80%)',
            filter: 'blur(70px)'
          }}
        />

        {/* Drifting Golden Light-Leak */}
        <div className="drifting-light-leak" />

        {/* Scene Edge Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 62%, rgba(100, 30, 43, 0.065) 100%)',
            pointerEvents: 'none'
          }}
        />
      </div>

      {/* Tactile 16mm Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="filmGrainFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.39
                      0 0 0 0 0.12
                      0 0 0 0 0.17
                      0 0 0 0 0.14 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#filmGrainFilter)" />
        </svg>
      </div>
    </>
  );
}

export default CinematicLighting;
