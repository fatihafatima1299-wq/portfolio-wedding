import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicImage } from './CinematicImage';

gsap.registerPlugin(ScrollTrigger);

export function CandidMoments({ data }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Heading reveal with warm light glow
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

      // Subtle parallax on select collage frames
      const floatingItems = sectionRef.current.querySelectorAll('.collage-parallax');
      floatingItems.forEach((item, idx) => {
        const speed = idx % 2 === 0 ? 25 : -25;
        gsap.to(item, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.6
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { heading, standalone1, standalone2, collage } = data;

  // Split collage into two balanced groups
  // Group 1: 5 images (4 + 5 + 3 = 12 cols, including small tucked buffet photo)
  const group1 = collage.slice(0, 5);
  // Group 2: 4 images (6 + 6 = 12 cols, 5 + 7 = 12 cols, perfectly aligned end)
  const group2 = collage.slice(5, 9);

  return (
    <section
      ref={sectionRef}
      className="candid-moments-section"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 12rem) clamp(1.5rem, 5vw, 6rem)',
        maxWidth: '1440px',
        margin: '0 auto',
        backgroundColor: 'var(--color-ivory)'
      }}
      aria-label="Our candid moments"
    >
      {/* Editorial Section Heading: "Our candid moments." with reduced gap beneath */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5.5rem)' }}>
        <h2
          ref={headingRef}
          className="heading-section"
          style={{
            marginBottom: '1.25rem'
          }}
        >
          <span style={{ fontStyle: 'normal', fontWeight: 500, color: 'var(--color-burgundy)' }}>
            Our{' '}
          </span>
          <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--color-burgundy-soft)' }}>
            candid{' '}
          </span>
          <span
            className="names-script"
            style={{
              fontStyle: 'normal',
              color: 'var(--color-gold)',
              fontSize: 'clamp(2.6rem, 4.8vw, 4.8rem)',
              textShadow: 'var(--text-glow-gold)',
              letterSpacing: '0.02em'
            }}
          >
            moments.
          </span>
        </h2>
      </div>

      {/* Standalone Frame 1: Large breathing portrait outside collage */}
      {standalone1 && (
        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto clamp(4.5rem, 9vw, 9rem) auto',
            padding: '0 1rem'
          }}
        >
          <CinematicImage
            image={standalone1}
            revealDuration={2.2}
            parallaxSpeed={0.18}
          />
        </div>
      )}

      {/* Balanced 12-Column Grid Spread 1 */}
      <div
        className="candid-12-grid"
        style={{
          marginBottom: 'clamp(5rem, 10vw, 10rem)',
          rowGap: 'clamp(2.5rem, 5vw, 5rem)'
        }}
      >
        {/* Row 1: Left detail (span 5, subtle rotation -1.5deg) */}
        {group1[0] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '1 / span 5',
              transform: 'rotate(-1.5deg)',
              zIndex: 2
            }}
          >
            <CinematicImage image={group1[0]} revealDuration={1.8} />
          </div>
        )}

        {/* Row 1: Right jewellery candid (span 7, aligned) */}
        {group1[1] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '6 / span 7',
              zIndex: 1
            }}
          >
            <CinematicImage image={group1[1]} revealDuration={2.0} />
          </div>
        )}

        {/* Row 2: Left cuisine detail (span 4) */}
        {group1[2] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '1 / span 4',
              zIndex: 2
            }}
          >
            <CinematicImage image={group1[2]} revealDuration={1.9} />
          </div>
        )}

        {/* Row 2: Center bridal party laugh (span 5, subtle rotation +1.5deg) */}
        {group1[3] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '5 / span 5',
              transform: 'rotate(1.5deg)',
              zIndex: 3
            }}
          >
            <CinematicImage image={group1[3]} revealDuration={2.1} />
          </div>
        )}

        {/* Row 2: Buffet feast photo kept SMALL tucked in as detail (span 3) */}
        {group1[4] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '10 / span 3',
              zIndex: 1
            }}
          >
            <CinematicImage image={group1[4]} revealDuration={1.8} />
          </div>
        )}
      </div>

      {/* Standalone Frame 2: Centered breathing portrait between collage groups */}
      {standalone2 && (
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto clamp(5rem, 10vw, 10rem) auto',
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

      {/* Balanced 12-Column Grid Spread 2 (Ends completely even and aligned) */}
      <div
        className="candid-12-grid"
        style={{
          marginBottom: 'clamp(5rem, 9vw, 9rem)',
          rowGap: 'clamp(2.5rem, 5vw, 5rem)'
        }}
      >
        {/* Row 1: Left floral dessert spread (span 6) */}
        {group2[0] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '1 / span 6',
              zIndex: 2
            }}
          >
            <CinematicImage image={group2[0]} revealDuration={1.9} />
          </div>
        )}

        {/* Row 1: Right embroidery detail (span 6) */}
        {group2[1] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '7 / span 6',
              zIndex: 1
            }}
          >
            <CinematicImage image={group2[1]} revealDuration={2.1} />
          </div>
        )}

        {/* Row 2 (Final Row): Left festive feast (span 5) */}
        {group2[2] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '1 / span 5',
              zIndex: 2
            }}
          >
            <CinematicImage image={group2[2]} revealDuration={1.8} />
          </div>
        )}

        {/* Row 2 (Final Row): Right candid moment (span 7, balanced end) */}
        {group2[3] && (
          <div
            className="collage-parallax"
            style={{
              gridColumn: '6 / span 7',
              zIndex: 2
            }}
          >
            <CinematicImage image={group2[3]} revealDuration={2.0} />
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .candid-12-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 3.5rem !important;
          }
          .collage-parallax {
            transform: none !important;
            width: 100% !important;
            max-width: 440px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
    </section>
  );
}

export default CandidMoments;
