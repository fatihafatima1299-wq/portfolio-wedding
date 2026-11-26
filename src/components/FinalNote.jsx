import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DropCap } from './DropCap';

gsap.registerPlugin(ScrollTrigger);

export function FinalNote({ backdropImage, monogramSrc }) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const backdropRef = useRef(null);
  const titleRef = useRef(null);
  const monogramRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Background slowly fades from ivory to deep burgundy as this section arrives
      gsap.fromTo(
        containerRef.current,
        { backgroundColor: '#F7F1E8' },
        {
          backgroundColor: '#380C14',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'top 20%',
            scrub: true
          }
        }
      );

      // Slow push-in on the full-bleed couple portrait under burgundy veil
      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          scale: 1.08,
          duration: 18,
          ease: 'power1.out',
          repeat: -1,
          yoyo: true
        });
      }

      // Staggered reveal of title and narrative lines
      const items = contentRef.current.querySelectorAll('.final-fade');
      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 32
        },
        {
          opacity: 1,
          y: 0,
          duration: 2.2,
          stagger: 0.38,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            once: true
          }
        }
      );

      // Final AZ monogram slow fade-in with gentle scale from 0.95 to 1
      if (monogramRef.current) {
        gsap.fromTo(
          monogramRef.current,
          {
            opacity: 0,
            scale: 0.95
          },
          {
            opacity: 1,
            scale: 1,
            duration: 2.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: monogramRef.current,
              start: 'top 85%',
              once: true
            }
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const portraitSrc = backdropImage?.src || '/images/hero%20image.jpg';
  const monogramImage = monogramSrc || '/images/monogram-transparent.png';

  return (
    <section
      ref={containerRef}
      className="final-note-section"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'clamp(8rem, 18vw, 18rem) clamp(1.5rem, 5vw, 4rem)',
        backgroundColor: '#F7F1E8',
        color: 'var(--color-ivory)',
        overflow: 'hidden'
      }}
      aria-label="Before the beginning — Final Chapter"
    >
      {/* Full-bleed Couple Portrait under Burgundy Veil (25-35% opacity) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      >
        <img
          ref={backdropRef}
          src={portraitSrc}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            filter: 'contrast(0.95) saturate(0.85) sepia(0.2)',
            opacity: 0.28,
            transform: 'scale(1.01)',
            willChange: 'transform'
          }}
        />

        {/* Deep Burgundy Veil Scrim */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(
              circle at center,
              rgba(56, 12, 20, 0.72) 0%,
              rgba(56, 12, 20, 0.92) 70%,
              #380C14 100%
            )`
          }}
        />
      </div>

      {/* Content Container */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '56ch',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {/* Title: "Before the beginning" (large, in script/italic, gold accent, no divider ornament) */}
        <div
          ref={titleRef}
          className="final-fade"
          style={{
            marginBottom: 'clamp(3.5rem, 7vw, 6rem)',
            textAlign: 'center'
          }}
        >
          <h2
            className="heading-section"
            style={{
              color: 'var(--color-ivory)',
              textShadow: 'var(--text-glow-ivory)',
              margin: 0
            }}
          >
            <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--color-champagne)' }}>
              Before the{' '}
            </span>
            <span
              className="names-script"
              style={{
                fontStyle: 'normal',
                color: 'var(--color-gold)',
                fontSize: 'clamp(2.8rem, 5.2vw, 5.4rem)',
                textShadow: 'var(--text-glow-gold)',
                letterSpacing: '0.02em'
              }}
            >
              beginning
            </span>
          </h2>
        </div>

        {/* Story paragraph with Gold Drop Cap "B", left-aligned with natural spacing */}
        <p
          className="story-passage final-fade"
          style={{
            marginBottom: '2.5rem',
            textAlign: 'left',
            color: 'rgba(247, 241, 232, 0.92)',
            textShadow: '0 0 18px rgba(230, 211, 168, 0.3)'
          }}
        >
          <DropCap letter="B" />
          efore Allah writes the story of two people together, He writes their stories apart. And
          while He writes, both of them wonder the same thing: why is it taking so long? They cannot
          see what He sees. He was never only preparing a wedding. He was preparing two hearts to
          walk into it, softening one, strengthening the other, and shaping each into a place where
          the other could finally rest.
        </p>

        {/* Tender line */}
        <p
          className="story-passage final-fade"
          style={{
            marginBottom: 'clamp(3.5rem, 7vw, 6rem)',
            fontStyle: 'italic',
            textAlign: 'center',
            color: 'var(--color-champagne)',
            textShadow: 'var(--text-glow-warm)'
          }}
        >
          So if the waiting was long, it was never empty.
        </p>

        {/* Final large line in italic/script gold-champagne: "Allah created everything in pairs." */}
        <div
          className="final-fade"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 4vw, 4rem)',
            fontStyle: 'italic',
            fontWeight: 400,
            lineHeight: 1.25,
            color: 'var(--color-champagne)',
            textShadow: '0 0 28px rgba(230, 211, 168, 0.55), 0 2px 4px rgba(0, 0, 0, 0.4)',
            letterSpacing: '-0.015em',
            marginBottom: 'clamp(4.5rem, 8vw, 7.5rem)',
            textAlign: 'center'
          }}
        >
          Allah created everything in pairs.
        </div>

        {/* Closing Sequence, in exact order:
            1. "Amayra & Zaviyar" in large gold script
            2. "1 December 2026" (same enlarged style as the hero, no rule)
            3. The AZ monogram as the final element at the very bottom
        */}
        <div
          className="names-script final-fade glow-gold"
          style={{
            fontSize: 'clamp(3.2rem, 5.8vw, 5.8rem)',
            color: 'var(--color-champagne)',
            letterSpacing: '0.02em',
            lineHeight: 1.1,
            marginBottom: '1rem'
          }}
        >
          Amayra &amp; Zaviyar
        </div>

        {/* Date: "1 December 2026" (same enlarged style as hero, Antique Gold, no divider rule) */}
        <div
          className="final-fade"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.8vw, 2.6rem)',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            textShadow: 'var(--text-glow-gold)',
            marginBottom: 'clamp(3rem, 6vw, 5rem)'
          }}
        >
          1 December 2026
        </div>

        {/* Final Element: Transparent Gold AZ Monogram at a moderate size */}
        <div
          ref={monogramRef}
          style={{
            width: 'clamp(140px, 18vw, 220px)',
            maxWidth: '65vw',
            margin: '0 auto',
            willChange: 'transform, opacity'
          }}
          aria-hidden="true"
        >
          <img
            src={monogramImage}
            alt="Amayra & Zaviyar Monogram"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              filter: 'drop-shadow(0 0 24px rgba(230, 211, 168, 0.45))'
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default FinalNote;
