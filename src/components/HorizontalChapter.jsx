import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicImage } from './CinematicImage';

gsap.registerPlugin(ScrollTrigger);

export function HorizontalChapter({
  chapter,
  isTender = false, // Slower motion for Rukhsati
  index = 0
}) {
  const pinWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const titleBlockRef = useRef(null);
  const ghostRef = useRef(null);

  const isDarkChamber = chapter.isDarkChamber || chapter.id === 'nikkah';
  const isRight = chapter.direction === 'right';

  useEffect(() => {
    const pinWrapper = pinWrapperRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;
    const titleBlock = titleBlockRef.current;
    const ghost = ghostRef.current;

    if (!pinWrapper || !track) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 0px)', () => {
      const getScrollDistance = () => {
        const trackWidth = track.scrollWidth;
        const windowWidth = window.innerWidth;
        const baseDistance = Math.max(0, trackWidth - windowWidth + (windowWidth * 0.18));
        return isTender ? baseDistance * 1.3 : baseDistance;
      };

      const getTravelDistance = () => {
        const trackWidth = track.scrollWidth;
        const windowWidth = window.innerWidth;
        return trackWidth - windowWidth + (windowWidth * 0.14);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinWrapper,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: isTender ? 1.45 : 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBar) {
              progressBar.style.transform = `scaleX(${self.progress})`;
            }
          }
        }
      });

      // Horizontal scrub translation:
      // Left chapters move leftward (-x), Right chapters move rightward (+x)
      tl.to(track, {
        x: () => (isRight ? 1 : -1) * getTravelDistance(),
        ease: 'none'
      }, 0);

      // Ghosted Backdrop: Drifting at slower parallax speed behind images
      // Mirrored opposite/slower: moves in same direction as track at 32% speed
      if (ghost && !prefersReducedMotion) {
        gsap.set(ghost, { yPercent: -50 });
        tl.to(ghost, {
          x: () => (isRight ? 1 : -1) * (getScrollDistance() * 0.32),
          ease: 'none'
        }, 0);
      }

      // Chapter Opening Title: lingers alone, then gently softens and shifts as gallery arrives
      if (titleBlock && !prefersReducedMotion) {
        tl.to(
          titleBlock,
          {
            opacity: 0.35,
            x: isRight ? 60 : -60,
            ease: 'power1.out',
            duration: 0.35
          },
          0.06
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, [chapter, isTender, isRight]);

  // Specific tonal world gradient
  const getTonalBackground = () => {
    if (isDarkChamber) {
      return 'linear-gradient(135deg, #641E2B 0%, #4D121E 60%, #380C14 100%)';
    }
    if (chapter.id === 'mehendi') {
      // Ivory with a whisper of dusty rose on one edge and muted sage on the other
      return 'linear-gradient(135deg, rgba(201, 160, 160, 0.16) 0%, rgba(247, 241, 232, 0.4) 45%, rgba(138, 154, 131, 0.12) 100%)';
    }
    if (chapter.id === 'mayoon') {
      // Champagne-gold glow like warm lamplight on ivory
      return 'linear-gradient(135deg, rgba(230, 211, 168, 0.22) 0%, rgba(247, 241, 232, 0.5) 50%, rgba(230, 211, 168, 0.15) 100%)';
    }
    if (chapter.id === 'rukhsati') {
      // Soft twilight rose, slightly dimmer, tender
      return 'linear-gradient(135deg, rgba(201, 160, 160, 0.25) 0%, rgba(100, 30, 43, 0.12) 50%, rgba(201, 160, 160, 0.2) 100%)';
    }
    if (chapter.id === 'valima') {
      // Bright warm ivory with champagne glow
      return 'linear-gradient(135deg, rgba(230, 211, 168, 0.25) 0%, rgba(247, 241, 232, 0.6) 45%, rgba(230, 211, 168, 0.22) 100%)';
    }
    return chapter.tint || 'transparent';
  };

  return (
    <div
      ref={pinWrapperRef}
      className={`chapter-pin-wrapper ${isDarkChamber ? 'theme-dark-chamber' : ''} ${isRight ? 'direction-right' : 'direction-left'}`}
      style={{
        position: 'relative',
        isolation: 'isolate',
        width: '100%',
        height: '100vh',
        minHeight: '620px',
        maxHeight: '100dvh',
        overflow: 'hidden',
        backgroundColor: isDarkChamber ? 'var(--color-burgundy)' : 'var(--color-ivory)',
        transition: 'background-color 1.2s ease'
      }}
      aria-label={`${chapter.name} Chapter`}
    >
      {/* Tonal World Ambient Glow Layer */}
      <div
        className="chapter-tint-layer"
        style={{
          background: getTonalBackground(),
          opacity: 0.95
        }}
      />

      {/* Ghosted Backdrop: Giant faint event name drifting at slower parallax speed behind images */}
      <div
        ref={ghostRef}
        className="ghosted-chapter-backdrop"
        style={{
          left: isRight ? 'auto' : '15%',
          right: isRight ? '15%' : 'auto',
          textAlign: isRight ? 'right' : 'left'
        }}
        aria-hidden="true"
      >
        {chapter.name}
      </div>

      {/* Pinned Horizontal Gallery Track */}
      <div
        ref={trackRef}
        className="horizontal-track"
        style={{
          position: isRight ? 'absolute' : 'relative',
          right: isRight ? 0 : 'auto',
          left: isRight ? 'auto' : 0,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: isRight ? 'row-reverse' : 'row',
          alignItems: 'center',
          height: '100%',
          width: 'max-content',
          paddingLeft: isRight ? 'clamp(5rem, 16vw, 20rem)' : 'clamp(2.5rem, 9vw, 11rem)',
          paddingRight: isRight ? 'clamp(2.5rem, 9vw, 11rem)' : 'clamp(5rem, 16vw, 20rem)',
          gap: 'clamp(3rem, 6.5vw, 9rem)',
          zIndex: 2
        }}
      >
        {/* Chapter Opening: Shows ONLY the chapter name in large gold script, vertically centered */}
        <div
          ref={titleBlockRef}
          className="gallery-item title-panel"
          style={{
            width: 'clamp(280px, 36vw, 540px)',
            flexShrink: 0,
            paddingLeft: isRight ? 'clamp(1.5rem, 4vw, 4rem)' : 0,
            paddingRight: isRight ? 0 : 'clamp(1.5rem, 4vw, 4rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: isRight ? 'flex-end' : 'flex-start',
            textAlign: isRight ? 'right' : 'left',
            alignSelf: 'center',
            zIndex: 10
          }}
        >
          <h2
            className="names-script glow-gold"
            style={{
              fontSize: 'clamp(4.2rem, 8.5vw, 8.5rem)',
              color: isDarkChamber ? 'var(--color-champagne)' : 'var(--color-gold)',
              lineHeight: 1,
              letterSpacing: '0.01em',
              margin: 0,
              fontWeight: 400
            }}
          >
            {chapter.name}
          </h2>
        </div>

        {/* Horizontal Flowing Images with Hero Scale Mix and Subtitle Interlude */}
        {chapter.images.map((img, i) => {
          const isLandscape = img.orientation === 'landscape';
          const isHeroInTrack = img.isHeroInTrack;

          // Scale mix: huge near full-height hero images mixed with staggered smaller images
          let itemWidth = 'clamp(250px, 27vw, 440px)';
          if (isHeroInTrack) {
            itemWidth = 'clamp(380px, 45vw, 660px)';
          } else if (isLandscape) {
            itemWidth = 'clamp(340px, 40vw, 620px)';
          }

          const offsetClass = isHeroInTrack
            ? 'offset-hero'
            : img.offset || (i % 3 === 0 ? 'offset-top' : i % 3 === 1 ? 'offset-center' : 'offset-bottom');

          // Place subtitle line interlude inside track between images (e.g. after 3rd image)
          const showInterlude = i === 2 && chapter.subtitleLine;

          return (
            <React.Fragment key={img.src + i}>
              {/* Image Frame */}
              <div
                className={`gallery-item ${offsetClass}`}
                style={{
                  width: itemWidth,
                  flexShrink: 0,
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <CinematicImage
                  image={img}
                  parallax={false}
                  revealDuration={1.85}
                  style={{
                    width: '100%',
                    height: isHeroInTrack ? '100%' : 'auto'
                  }}
                  imgStyle={isHeroInTrack ? { objectFit: 'cover' } : {}}
                />
              </div>

              {/* Subtitle Line Quote Interlude inside horizontal track (no divider line underneath) */}
              {showInterlude && (
                <div className="chapter-track-interlude">
                  <div
                    className="chapter-track-interlude-text"
                    style={{
                      color: isDarkChamber ? 'var(--color-champagne)' : 'var(--color-burgundy)'
                    }}
                  >
                    "{chapter.subtitleLine}"
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Hairline Gold Progress Line at Bottom: fills left->right or right->left */}
      <div className="gold-progress-track" aria-hidden="true">
        <div
          ref={progressBarRef}
          className="gold-progress-bar"
          style={{
            transformOrigin: isRight ? 'right' : 'left'
          }}
        />
      </div>
    </div>
  );
}

export default HorizontalChapter;
