import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicImage } from './CinematicImage';
import { DropCap } from './DropCap';

gsap.registerPlugin(ScrollTrigger);

export function Maktoob({ images }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const passageRef = useRef(null);
  const frameLeftRef = useRef(null);
  const frameRightRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Soft watermark monogram fade-in and very slow subtle parallax drift
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 0.11, // 8 to 14% opacity
            y: 0,
            duration: 2.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              once: true
            }
          }
        );

        gsap.to(watermarkRef.current, {
          y: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2.2
          }
        });
      }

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

      // Paragraph lines staggered reveal
      const sentences = passageRef.current.querySelectorAll('.story-sentence');
      gsap.fromTo(
        sentences,
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.8,
          stagger: 0.32,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: passageRef.current,
            start: 'top 80%',
            once: true
          }
        }
      );

      // Asymmetrical parallax drifting of the intimate frames
      if (frameLeftRef.current) {
        gsap.to(frameLeftRef.current, {
          y: -95,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.4
          }
        });
      }

      if (frameRightRef.current) {
        gsap.to(frameRightRef.current, {
          y: 85,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.9
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const imgRing = images?.[0]; // maktoob-1.jpg (ring ceremony)
  const imgLights = images?.[1]; // maktoob-2.jpg (couple in night lights)

  return (
    <section
      ref={sectionRef}
      className="maktoob-section"
      style={{
        position: 'relative',
        padding: 'clamp(6rem, 14vw, 15rem) clamp(1.5rem, 5vw, 6rem)',
        maxWidth: '1440px',
        margin: '0 auto',
        overflow: 'hidden'
      }}
      aria-label="Maktoob Story"
    >
      {/* Soft Watermark Monogram behind heading and paragraph (8-14% opacity, transparent PNG) */}
      <div
        ref={watermarkRef}
        style={{
          position: 'absolute',
          top: '46%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(320px, 48vw, 680px)',
          maxWidth: '85vw',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0,
          userSelect: 'none',
          willChange: 'transform, opacity'
        }}
        aria-hidden="true"
      >
        <img
          src="/images/monogram-transparent.png"
          alt=""
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            filter: 'drop-shadow(0 0 25px rgba(176, 138, 85, 0.25))'
          }}
        />
      </div>

      {/* Intimate Editorial Frame 1 (Left): Ring Ceremony */}
      {imgRing && (
        <div
          ref={frameLeftRef}
          style={{
            position: 'absolute',
            left: 'clamp(1rem, 4vw, 5rem)',
            top: '24%',
            width: 'clamp(220px, 25vw, 360px)',
            zIndex: 1,
            pointerEvents: 'none',
            opacity: 0.95
          }}
          className="hide-mobile"
        >
          <CinematicImage
            image={imgRing}
            revealDuration={2.2}
            parallax={false}
            style={{ width: '100%' }}
          />
        </div>
      )}

      {/* Intimate Editorial Frame 2 (Right): Twilight Walk */}
      {imgLights && (
        <div
          ref={frameRightRef}
          style={{
            position: 'absolute',
            right: 'clamp(1rem, 4.5vw, 5.5rem)',
            bottom: '12%',
            width: 'clamp(230px, 27vw, 380px)',
            zIndex: 1,
            pointerEvents: 'none',
            opacity: 0.95
          }}
          className="hide-mobile"
        >
          <CinematicImage
            image={imgLights}
            revealDuration={2.4}
            parallax={false}
            style={{ width: '100%' }}
          />
        </div>
      )}

      {/* Main Story Column */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '56ch',
          margin: '0 auto',
          textAlign: 'left'
        }}
      >
        {/* Heading: One single heading over two lines, identical font, size, weight, style, and Royal Burgundy color */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(3.5rem, 7vw, 6rem)' }}>
          <h2
            ref={headingRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 5.2vw, 5.2rem)',
              fontWeight: 500,
              fontStyle: 'normal',
              color: 'var(--color-burgundy)',
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              textShadow: 'var(--text-glow-warm)',
              margin: 0
            }}
          >
            <div>Maktoob</div>
            <div style={{ letterSpacing: '0.04em' }}>IT'S WRITTEN</div>
          </h2>
        </div>

        {/* Story copy with Gold Drop Cap, normal word spacing (no text-align justify), left-aligned */}
        <div ref={passageRef} className="story-passage" style={{ margin: '0 auto', textAlign: 'left' }}>
          <p className="story-sentence" style={{ marginBottom: '1.8rem', textAlign: 'left' }}>
            <DropCap letter="T" />
            hey had known each other all their lives without ever truly knowing. A friend's son, a
            friend's daughter, two faces at the edge of family gatherings, a soft salaam, and the
            crowd closing in again.
          </p>

          <p className="story-sentence" style={{ marginBottom: '1.8rem', textAlign: 'left' }}>
            Nothing in that room whispered that a whole home stood there, in a borrowed chair. But
            life is a patient storyteller. It lets years pass like pages, until one day a greeting
            lingered a breath too long, and a thought refused to leave.
          </p>

          <p className="story-sentence" style={{ marginBottom: '2.5rem', textAlign: 'left' }}>
            Now they search for each other in every room. The strangers who once nodded and walked
            past are husband and wife, and each other's home.
          </p>
        </div>

        {/* Mobile-only visible intimate portrait stream for small screens */}
        {(imgRing || imgLights) && (
          <div
            className="show-mobile-only"
            style={{
              display: 'none',
              marginTop: '3.5rem',
              flexDirection: 'column',
              gap: '2.5rem'
            }}
          >
            {imgRing && (
              <div style={{ maxWidth: '340px', margin: '0 auto' }}>
                <CinematicImage image={imgRing} />
              </div>
            )}
            {imgLights && (
              <div style={{ maxWidth: '340px', margin: '0 auto' }}>
                <CinematicImage image={imgLights} />
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hide-mobile {
            display: none !important;
          }
          .show-mobile-only {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Maktoob;
