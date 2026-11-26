import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicImage } from './CinematicImage';
import { GoldOrnament } from './GoldOrnament';

gsap.registerPlugin(ScrollTrigger);

export function MoreToWedding({ data }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            once: true
          }
        }
      );

      // Staggered parallax on collage elements
      const floatingItems = sectionRef.current.querySelectorAll('.collage-parallax');
      floatingItems.forEach((item, idx) => {
        const speed = idx % 2 === 0 ? 35 : -40;
        gsap.to(item, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { heading, standalone1, standalone2, collage } = data;

  // Split collage into two graceful editorial spreads
  const spread1 = collage.slice(0, 5);
  const spread2 = collage.slice(5);

  return (
    <section
      ref={sectionRef}
      className="more-to-wedding-section"
      style={{
        position: 'relative',
        padding: 'clamp(6rem, 14vw, 15rem) clamp(1.5rem, 5vw, 6rem)',
        maxWidth: '1440px',
        margin: '0 auto',
        backgroundColor: 'var(--color-ivory)'
      }}
      aria-label="More to the wedding"
    >
      {/* Editorial Section Heading */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(5rem, 10vw, 10rem)' }}>
        <h2
          ref={headingRef}
          className="heading-section"
          style={{
            fontStyle: 'italic',
            fontWeight: 300,
            marginBottom: '1.5rem'
          }}
        >
          {heading || 'More to the wedding.'}
        </h2>
        <GoldOrnament />
      </div>

      {/* Standalone Frame 1: Large breathing portrait outside collage */}
      {standalone1 && (
        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto clamp(6rem, 12vw, 12rem) auto',
            padding: '0 1rem'
          }}
        >
          <CinematicImage
            image={standalone1}
            revealDuration={2.2}
            parallaxSpeed={0.2}
          />
        </div>
      )}

      {/* Editorial Spread 1: Asymmetrical magazine layout with subtle rotations and generous space */}
      <div
        className="collage-grid"
        style={{
          marginBottom: 'clamp(6rem, 14vw, 14rem)'
        }}
      >
        {/* Item 0: Offset left */}
        {spread1[0] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '1 / span 5',
              transform: 'rotate(-1.5deg)',
              zIndex: 2
            }}
          >
            <CinematicImage image={spread1[0]} revealDuration={1.8} />
          </div>
        )}

        {/* Item 1: Higher, offset right */}
        {spread1[1] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '7 / span 6',
              transform: 'translateY(-5%) rotate(1.8deg)',
              zIndex: 1
            }}
          >
            <CinematicImage image={spread1[1]} revealDuration={2.0} />
          </div>
        )}

        {/* Item 2: Overlapping center-left */}
        {spread1[2] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '3 / span 6',
              transform: 'translateY(10%) rotate(-0.8deg)',
              zIndex: 3
            }}
          >
            <CinematicImage image={spread1[2]} revealDuration={2.1} />
          </div>
        )}

        {/* Item 3: Tall detail on right */}
        {spread1[3] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '9 / span 4',
              transform: 'rotate(2deg)',
              zIndex: 2
            }}
          >
            <CinematicImage image={spread1[3]} revealDuration={1.9} />
          </div>
        )}

        {/* Item 4: Bottom anchor */}
        {spread1[4] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '2 / span 5',
              transform: 'rotate(-2deg)',
              zIndex: 2
            }}
          >
            <CinematicImage image={spread1[4]} revealDuration={2.0} />
          </div>
        )}
      </div>

      {/* Standalone Frame 2: Centered full moment between collage groups */}
      {standalone2 && (
        <div
          style={{
            maxWidth: '740px',
            margin: '0 auto clamp(7rem, 14vw, 14rem) auto',
            padding: '0 1rem'
          }}
        >
          <CinematicImage
            image={standalone2}
            revealDuration={2.3}
            parallaxSpeed={0.2}
          />
        </div>
      )}

      {/* Editorial Spread 2: Secondary collage grouping */}
      <div
        className="collage-grid"
        style={{
          marginBottom: 'clamp(5rem, 10vw, 10rem)'
        }}
      >
        {spread2[0] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '2 / span 5',
              transform: 'rotate(1.2deg)',
              zIndex: 2
            }}
          >
            <CinematicImage image={spread2[0]} revealDuration={1.9} />
          </div>
        )}

        {spread2[1] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '8 / span 5',
              transform: 'translateY(-8%) rotate(-2.2deg)',
              zIndex: 1
            }}
          >
            <CinematicImage image={spread2[1]} revealDuration={2.1} />
          </div>
        )}

        {spread2[2] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '4 / span 6',
              transform: 'translateY(12%) rotate(0.8deg)',
              zIndex: 3
            }}
          >
            <CinematicImage image={spread2[2]} revealDuration={2.0} />
          </div>
        )}

        {spread2[3] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '1 / span 4',
              transform: 'rotate(-1.8deg)',
              zIndex: 2
            }}
          >
            <CinematicImage image={spread2[3]} revealDuration={1.8} />
          </div>
        )}
      </div>

      {/* Mughal Gold Divider to conclude chapter */}
      <div style={{ marginTop: 'clamp(4rem, 8vw, 8rem)' }}>
        <GoldOrnament />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .collage-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 4rem !important;
          }
          .collage-parallax {
            transform: none !important;
            width: 100% !important;
            max-width: 420px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
    </section>
  );
}

export default MoreToWedding;
