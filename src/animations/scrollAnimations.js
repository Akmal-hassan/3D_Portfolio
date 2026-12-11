import { registerGsapPlugins, prefersReducedMotion } from './gsapConfig';

const { gsap, ScrollTrigger } = registerGsapPlugins();

export function runHeroEntrance(scopeRef) {
  if (!scopeRef?.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

    tl.from('.hero-anim-badge', {
      y: 16,
      opacity: 0,
      duration: 0.7,
    })
      .from(
        '.hero-anim-title',
        {
          y: 34,
          opacity: 0,
          duration: 0.95,
        },
        '-=0.45'
      )
      .from(
        '.hero-anim-identity',
        {
          y: 20,
          opacity: 0,
          duration: 0.75,
        },
        '-=0.6'
      )
      .from(
        '.hero-anim-subtitle',
        {
          y: 20,
          opacity: 0,
          duration: 0.8,
        },
        '-=0.55'
      )
      .from(
        '.hero-anim-cta',
        {
          y: 18,
          opacity: 0,
          stagger: 0.09,
          duration: 0.7,
        },
        '-=0.55'
      )
      .from(
        '.hero-anim-footer',
        {
          y: 14,
          opacity: 0,
          duration: 0.7,
        },
        '-=0.45'
      );
  }, scopeRef);

  return () => ctx.revert();
}

export function initPortfolioScrollAnimations(scopeRef) {
  if (!scopeRef?.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.utils.toArray('.gsap-reveal').forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    gsap.utils.toArray('.gsap-stagger-group').forEach((group) => {
      const items = group.querySelectorAll('.gsap-stagger-item');
      if (!items.length) return;
      gsap.from(items, {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      });
    });

    const timelineProgress = document.querySelector('.timeline-progress');
    const timelineWrapper = document.querySelector('.timeline-wrapper');
    if (timelineProgress && timelineWrapper) {
      gsap.to(timelineProgress, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: timelineWrapper,
          start: 'top 74%',
          end: 'bottom 80%',
          scrub: 0.4,
        },
      });
    }

    gsap.utils.toArray('.timeline-item').forEach((item) => {
      gsap.from(item, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
        },
      });
    });
  }, scopeRef);

  ScrollTrigger.refresh();
  return () => ctx.revert();
}
