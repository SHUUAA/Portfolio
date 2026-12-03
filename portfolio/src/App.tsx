import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Analytics } from '@vercel/analytics/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';

gsap.registerPlugin(ScrollTrigger);
import { Hero } from './components/Hero';
import { Sections } from './components/Sections';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { useTheme } from './hooks/useTheme';

const Projects = lazy(() => import('./pages/Projects').then((m) => ({ default: m.Projects })));
const Chatbot = lazy(() => import('./components/Chatbot'));

// Smoothly scroll to the URL hash via Lenis after route changes.
// When there's no hash (e.g. clicking "Index" from /projects), scroll to top.
// The setTimeout gives the route's content time to mount before measuring.
const ScrollToHash: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    const id = window.setTimeout(() => {
      const lenis = (window as any).lenis;
      if (location.hash) {
        if (lenis && typeof lenis.scrollTo === 'function') {
          lenis.scrollTo(location.hash, { offset: -56 });
        } else {
          document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // No hash — scroll to top (e.g. clicking "Index" from /projects)
        if (lenis && typeof lenis.scrollTo === 'function') {
          lenis.scrollTo(0, { immediate: false });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }, 120);
    return () => window.clearTimeout(id);
  }, [location.pathname, location.hash]);
  return null;
};

const PRELOADER_KEY = 'portfolio-preloaded';

export default function App() {
  // The ~5s intro plays once per browser session; reloads skip it.
  const [loading, setLoading] = useState(() => {
    try { return sessionStorage.getItem(PRELOADER_KEY) !== '1'; } catch { return true; }
  });
  const finishLoading = useCallback(() => {
    try { sessionStorage.setItem(PRELOADER_KEY, '1'); } catch { /* storage blocked */ }
    setLoading(false);
  }, []);

  // Initialize theme — applies .dark class to <html> and persists choice
  useTheme();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // Sync Lenis with GSAP ScrollTrigger so scroll-triggered animations
    // and the velocity hook fire correctly under smooth scroll.
    lenis.on('scroll', ScrollTrigger.update);
    const tickerCb = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    (window as any).lenis = lenis;

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  return (
    <div className="relative w-full bg-bg text-fg overflow-hidden font-sans min-h-screen transition-colors duration-300">
      <CustomCursor />

      {loading && <Preloader onComplete={finishLoading} />}

      <div
        className={loading ? 'h-screen overflow-hidden' : ''}
      >
        <ScrollProgress />
        <Navbar />
        <ScrollToHash />

        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Sections />
            </main>
          } />
          <Route path="/projects" element={<Suspense fallback={null}><Projects /></Suspense>} />
        </Routes>

        <Suspense fallback={null}><Chatbot /></Suspense>
        <Analytics />
      </div>
    </div>
  );
}
