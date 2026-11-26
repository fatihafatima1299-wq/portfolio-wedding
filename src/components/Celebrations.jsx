import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HorizontalChapter } from './HorizontalChapter';

gsap.registerPlugin(ScrollTrigger);

export function Celebrations({ celebrationsData }) {
  const introRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 80%',
            once: true
          }
        }
      );
    }, introRef);

    return () => ctx.revert();
  }, []);

  const { mayoon, mehendi, nikkah, rukhsati, valima } = celebrationsData;

  return (
    <section className="celebrations-master-section" aria-label="The Celebrations">
      {/* Intro Portal to Celebrations */}
      <div
        ref={introRef}
        style={{
          paddingTop: 'clamp(6rem, 13vw, 13rem)',
          paddingBottom: 'clamp(4rem, 8vw, 8rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          textAlign: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        <h2
          ref={headingRef}
          className="heading-section"
          style={{
            marginBottom: '1.5rem'
          }}
        >
          <span style={{ fontStyle: 'normal', fontWeight: 500, color: 'var(--color-burgundy)' }}>
            The{' '}
          </span>
          <span
            className="names-script"
            style={{
              fontStyle: 'normal',
              color: 'var(--color-gold)',
              fontSize: 'clamp(2.8rem, 5vw, 5.2rem)',
              textShadow: 'var(--text-glow-gold)',
              letterSpacing: '0.02em'
            }}
          >
            Celebrations
          </span>
        </h2>
      </div>

      {/* Chapter 1: MAYOON (Champagne-gold glow like warm lamplight on ivory) */}
      {mayoon && (
        <HorizontalChapter
          chapter={mayoon}
          index={0}
        />
      )}

      {/* Chapter 2: MEHENDI (Ivory with dusty rose and muted sage) */}
      {mehendi && (
        <HorizontalChapter
          chapter={mehendi}
          index={1}
        />
      )}

      {/* Chapter 3: NIKKAH (The Sacred Dark Chamber: Royal Burgundy & Gold) */}
      {nikkah && (
        <HorizontalChapter
          chapter={nikkah}
          index={2}
        />
      )}

      {/* Chapter 4: RUKHSATI (Twilight Rose, slowest motion, most tender) */}
      {rukhsati && (
        <HorizontalChapter
          chapter={rukhsati}
          isTender={true}
          index={3}
        />
      )}

      {/* Chapter 5: VALIMA (Bright warm ivory with champagne glow, arrival & light) */}
      {valima && (
        <HorizontalChapter
          chapter={valima}
          index={4}
        />
      )}
    </section>
  );
}

export default Celebrations;
