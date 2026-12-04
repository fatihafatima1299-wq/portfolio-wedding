import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ heroImage, text }) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Gentle Ken Burns push-in (scale 1.0 to 1.075 at most)
      gsap.to(imgRef.current, {
        scale: 1.075,
        duration: 18,
        ease: 'power1.out',
        repeat: -1,
        yoyo: true
      });

      // Subtle parallax fade on scroll
      gsap.to(imgRef.current, {
        yPercent: 8,
        opacity: 0.65,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Staggered text reveal with warm silk-like easing
      const lines = textRef.current.querySelectorAll('.hero-fade');
      gsap.fromTo(
        lines,
        {
          opacity: 0,
          y: 28
        },
        {
          opacity: 1,
          y: 0,
          duration: 2.2,
          stagger: 0.32,
          ease: 'power3.out',
          delay: 0.3
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '100vh',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem 1.5rem'
      }}
      aria-label="Amayra & Zaviyar Wedding Film Opening"
    >
      {/* Full-viewport Night Lawn Portrait Frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          overflow: 'hidden'
        }}
      >
        {/* Blurred Placeholder */}
        {heroImage?.placeholder && (
          <img
            src={heroImage.placeholder}
            alt=""
            aria-hidden="true"
            className="hero-bg-img"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '78% 55%',
              filter: 'blur(25px)',
              transform: 'scale(1.1)',
              opacity: 0.8
            }}
          />
        )}

        {/* Master Photo: Night lawn with fairy lights and couple shifted right */}
        <img
          ref={imgRef}
          src={heroImage?.src || '/images/hero-new.jpg'}
          alt={heroImage?.alt || 'Amayra & Zaviyar walking hand in hand through illuminated lawn'}
          loading="eager"
          decoding="async"
          className="film-graded hero-bg-img"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '78% 55%',
            transform: 'scale(1.01)',
            willChange: 'transform'
          }}
        />

        {/* Bottom Ivory Transition Wash: Lowest 22% only so couple and fairy lights stay completely clear */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '22%',
            background: `linear-gradient(
              to bottom,
              transparent 0%,
              rgba(247, 241, 232, 0.3) 40%,
              rgba(247, 241, 232, 0.82) 80%,
              #F7F1E8 100%
            )`,
            pointerEvents: 'none',
            zIndex: 2
          }}
        />
      </div>

      {/* Hero Typography: Optically centred both horizontally & vertically in the viewport */}
      <div
        ref={textRef}
        className="hero-text-block"
        style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: 'min(55vw, 640px)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 'clamp(0.85rem, 1.8vh, 1.6rem)'
        }}
      >
        {/* Soft, heavily blurred radial deep-burgundy scrim (45% opacity) centred behind text block only */}
        <div
          style={{
            position: 'absolute',
            inset: '-32% -28%',
            background: 'radial-gradient(ellipse at center, rgba(46, 8, 16, 0.46) 0%, rgba(46, 8, 16, 0.28) 50%, rgba(46, 8, 16, 0.08) 75%, transparent 92%)',
            filter: 'blur(45px)',
            pointerEvents: 'none',
            zIndex: -1,
            borderRadius: '50%'
          }}
          aria-hidden="true"
        />

        {/* 1. Main Title: Balanced into 2 lines, warm ivory (#F7F1E8), soft dark shadow */}
        <h1
          className="title-hero hero-fade"
          style={{
            color: '#F7F1E8',
            fontSize: 'clamp(2.4rem, 5.5vw, 5rem)',
            lineHeight: 1.18,
            maxWidth: '15ch',
            textWrap: 'balance',
            textShadow: '0 2px 24px rgba(40, 8, 16, 0.7), 0 0 4px rgba(40, 8, 16, 0.5)',
            margin: 0
          }}
        >
          <span style={{ fontStyle: 'normal', fontWeight: 500, color: '#F7F1E8' }}>
            {text?.titleLine1 || 'Written'}{' '}
          </span>
          <span style={{ fontStyle: 'italic', fontWeight: 400, color: '#F7F1E8' }}>
            {text?.titleLine2 || 'long before we knew.'}
          </span>
        </h1>

        {/* 2. Names in Script: "Amayra & Zaviyar" in champagne (#E6D3A8) with soft dark shadow */}
        <div
          className="names-script hero-fade"
          style={{
            color: '#E6D3A8',
            letterSpacing: '0.02em',
            fontSize: 'clamp(2.8rem, 5vw, 5.2rem)',
            textShadow: '0 2px 24px rgba(40, 8, 16, 0.7), 0 0 4px rgba(40, 8, 16, 0.5)',
            lineHeight: 1.15
          }}
        >
          {text?.names || 'Amayra & Zaviyar'}
        </div>

        {/* 3. Date: "1 December 2026" in lightened antique gold (#C9A46A) with soft dark shadow */}
        <div
          className="hero-fade"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 2.4vw, 2.4rem)',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#C9A46A',
            textShadow: '0 2px 24px rgba(40, 8, 16, 0.7), 0 0 4px rgba(40, 8, 16, 0.5)'
          }}
        >
          {text?.date || '1 December 2026'}
        </div>
      </div>

      {/* Tiny Gold Scroll Cue: animated hairline at bottom edge */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          zIndex: 3
        }}
        aria-hidden="true"
      >
        <div className="scroll-cue">
          <div className="scroll-cue-line" />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-section {
            min-height: 100svh !important;
            height: 100svh !important;
            padding: 1.5rem 1rem !important;
          }
          .hero-bg-img {
            object-position: 70% 50% !important;
          }
          .hero-text-block {
            max-width: 90% !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;
