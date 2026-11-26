import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import imagesConfig from './images.config';
import CinematicLighting from './components/CinematicLighting';
import Hero from './components/Hero';
import Maktoob from './components/Maktoob';
import Celebrations from './components/Celebrations';
import CandidMoments from './components/CandidMoments';
import FinalNote from './components/FinalNote';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.6
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <main
      className="wedding-film-experience"
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-ivory)',
        color: 'var(--color-burgundy)',
        minHeight: '100vh',
        overflowX: 'clip'
      }}
    >
      {/* Layered Cinematic Lighting: Lamplight radial glows, drifting golden light leak, vignette, and 5% film grain */}
      <CinematicLighting />

      {/* 1) HERO: "Written long before we knew.", "Amayra & Zaviyar", "1 December 2026" */}
      <Hero heroImage={imagesConfig.hero} />

      {/* 2) MAKTOOB: "Maktoob. It was written.", Gold Drop Cap, New intimate frames drifting */}
      <Maktoob images={imagesConfig.maktoob} />

      {/* 3) THE CELEBRATIONS: 5 Pinned chapters with ghosted backdrops, hero-scale mix, and Nikkah Dark Chamber */}
      <Celebrations celebrationsData={imagesConfig.celebrations} />

      {/* 4) OUR CANDID MOMENTS: Balanced 12-column grid, standalone frames, small tucked buffet photo */}
      <CandidMoments data={imagesConfig.candidMoments} />

      {/* 5) FINAL NOTE: "Before the beginning", deep burgundy fade, "Allah created everything in pairs.", AZ Monogram */}
      <FinalNote
        backdropImage={imagesConfig.finalNote?.backdrop}
        monogramSrc={imagesConfig.monogram}
      />
    </main>
  );
}

export default App;
