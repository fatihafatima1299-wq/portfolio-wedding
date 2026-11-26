import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * CinematicImage
 * - Slow cinematic reveal (clip-path reveal + scale 1.12 -> 1.0)
 * - Warm film grading: sepia(0.08) saturate(1.05) contrast(1.02)
 * - Soft diffused warm shadow
 * - Progressive loading with blurred placeholder
 * - Aspect ratio protection and zero awkward face cropping
 */
export function CinematicImage({
  image,
  className = '',
  style = {},
  imgStyle = {},
  priority = false,
  parallax = true,
  parallaxSpeed = 0.15,
  revealDuration = 1.9,
  aspectRatio = null,
  containerRef = null
}) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef(null);
  const innerImgRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = innerImgRef.current;
    if (!frame || !img) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
      gsap.set(img, { scale: 1 });
      return;
    }

    // Initial cinematic reveal state
    gsap.set(frame, {
      clipPath: 'inset(7% 0% 7% 0%)',
      opacity: 0.18
    });
    gsap.set(img, {
      scale: 1.12
    });

    const triggerOptions = {
      trigger: frame,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(frame, {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: revealDuration,
          ease: 'power3.out'
        });
        gsap.to(img, {
          scale: 1.0,
          duration: revealDuration + 0.35,
          ease: 'power2.out'
        });
      }
    };

    if (containerRef && containerRef.current) {
      triggerOptions.horizontal = true;
      triggerOptions.containerAnimation = containerRef.current;
    }

    const st = ScrollTrigger.create(triggerOptions);

    let parallaxTween = null;
    if (parallax && !containerRef) {
      parallaxTween = gsap.to(img, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.3
        }
      });
    }

    return () => {
      st.kill();
      if (parallaxTween && parallaxTween.scrollTrigger) {
        parallaxTween.scrollTrigger.kill();
      }
    };
  }, [parallax, containerRef, revealDuration]);

  const targetAspect = aspectRatio || image?.aspectRatio || (image?.width && image?.height ? image.width / image.height : 0.75);

  return (
    <div
      ref={frameRef}
      className={`cinematic-frame ${className}`}
      style={{
        aspectRatio: `${targetAspect}`,
        ...style
      }}
    >
      {/* Tiny blur placeholder for instant visual warmth */}
      {image?.placeholder && (
        <img
          src={image.placeholder}
          alt=""
          aria-hidden="true"
          className="cinematic-blur-placeholder"
          style={{ opacity: loaded ? 0 : 0.95 }}
        />
      )}

      {/* Main High-Res Image with Warm Grade */}
      <img
        ref={innerImgRef}
        src={image?.src}
        alt={image?.alt || 'Wedding film moment of Amayra and Zaviyar'}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className="cinematic-img film-graded"
        style={{
          opacity: loaded ? 1 : 0,
          ...imgStyle
        }}
      />
    </div>
  );
}

export default CinematicImage;
