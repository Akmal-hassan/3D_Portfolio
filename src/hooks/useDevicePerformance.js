import { useEffect, useState } from 'react';

/**
 * Tracks viewport size, reduced-motion preference, and coarse pointer state
 * so 3D scenes adapt particle count, DPR, and physics complexity gracefully.
 */
export function useDevicePerformance() {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, prefersReducedMotion: false, dpr: [1, 1.5] };
    }
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      isMobile,
      prefersReducedMotion,
      dpr: isMobile ? [1, 1.25] : [1, 1.75],
    };
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isMobile = window.innerWidth < 768;
      setState({
        isMobile,
        prefersReducedMotion: mqMotion.matches,
        dpr: isMobile ? [1, 1.25] : [1, 1.75],
      });
    };

    window.addEventListener('resize', update, { passive: true });
    mqMotion.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      mqMotion.removeEventListener('change', update);
    };
  }, []);

  return state;
}

/**
 * Observes whether a DOM container is visible in the viewport so off-screen
 * Three.js canvases and Rapier physics loops pause automatically.
 */
export function useInView(ref, rootMargin = '180px') {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
