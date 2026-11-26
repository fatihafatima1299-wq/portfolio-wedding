import React from 'react';

/**
 * Very subtle SVG noise film-grain overlay
 * Provides a tactile, printed editorial texture to the ivory canvas
 */
export function FilmGrain() {
  return (
    <div className="film-grain" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id="filmGrainNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.39
                    0 0 0 0 0.12
                    0 0 0 0 0.17
                    0 0 0 0.12 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#filmGrainNoise)" />
      </svg>
    </div>
  );
}

export default FilmGrain;
