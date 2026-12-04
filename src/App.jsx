import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getDefaultSiteContent, loadSiteContent } from './utils/siteContentStore';
import CinematicLighting from './components/CinematicLighting';
import Hero from './components/Hero';
import Maktoob from './components/Maktoob';
import Celebrations from './components/Celebrations';
import CandidMoments from './components/CandidMoments';
import FinalNote from './components/FinalNote';
import TenthouseAdmin from './components/TenthouseAdmin';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const isBackofficeRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/backoffice';

  const [siteContent, setSiteContent] = useState(() => getDefaultSiteContent());

  useEffect(() => {
    if (isBackofficeRoute) return;

    let active = true;
    loadSiteContent().then((loaded) => {
      if (active && loaded) {
        setSiteContent(loaded);
      }
    });

    const handleUpdate = (e) => {
      if (e.detail) {
        setSiteContent(e.detail);
      }
    };
    window.addEventListener('site-content-updated', handleUpdate);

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
      active = false;
      window.removeEventListener('site-content-updated', handleUpdate);
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [isBackofficeRoute]);

  if (isBackofficeRoute) {
    return <TenthouseAdmin />;
  }

  const { text, images } = siteContent;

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
      <Hero heroImage={images.hero} text={text?.hero} />

      {/* 2) MAKTOOB: "Maktoob. It was written.", Gold Drop Cap, New intimate frames drifting */}
      <Maktoob images={images.maktoob} text={text?.maktoob} />

      {/* 3) THE CELEBRATIONS: 5 Pinned chapters with ghosted backdrops, hero-scale mix, and Nikkah Dark Chamber */}
      <Celebrations celebrationsData={images.celebrations} text={text?.celebrations} />

      {/* 4) OUR CANDID MOMENTS: Balanced 12-column grid, standalone frames, small tucked buffet photo */}
      <CandidMoments data={images.candidMoments} text={text?.candidMoments} />

      {/* 5) FINAL NOTE: "Before the beginning", deep burgundy fade, "Allah created everything in pairs.", AZ Monogram */}
      <FinalNote
        backdropImage={images.finalNote?.backdrop}
        monogramSrc={images.monogram}
        text={text?.finalNote}
      />
    </main>
  );
}

export default App;
