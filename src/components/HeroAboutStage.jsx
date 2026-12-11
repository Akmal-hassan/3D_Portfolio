import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import { prefersReducedMotion, registerGsapPlugins } from '../animations/gsapConfig';

const { gsap, ScrollTrigger } = registerGsapPlugins();

/**
 * Coordinates the shared 3D portrait stage across the Hero and About sections,
 * driving a continuous scrub-based GSAP ScrollTrigger transition between them.
 */
export default function HeroAboutStage() {
  const stageRef = useRef(null);
  const heroSlotRef = useRef(null);
  const aboutSlotRef = useRef(null);
  const rigRef = useRef(null);
  const cardRef = useRef(null);
  const [imgSrc, setImgSrc] = useState('/images/akmal-portrait-cutout.png');

  // Subtle 3D parallax tilt + studio spotlight tracking on the portrait card
  const handlePointerMove = (e) => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = (ny - 0.5) * -10;
    const ry = (nx - 0.5) * 12;

    card.style.setProperty('--px', `${(nx * 100).toFixed(1)}%`);
    card.style.setProperty('--py', `${(ny * 100).toFixed(1)}%`);
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const heroSlot = heroSlotRef.current;
    const aboutSlot = aboutSlotRef.current;
    const rig = rigRef.current;
    const aboutSection = document.getElementById('about');

    if (!stage || !heroSlot || !aboutSlot || !rig || !aboutSection) return undefined;

    const reduced = prefersReducedMotion();

    const getCoords = () => {
      const stageRect = stage.getBoundingClientRect();
      const heroRect = heroSlot.getBoundingClientRect();
      const aboutRect = aboutSlot.getBoundingClientRect();

      return {
        startX: heroRect.left - stageRect.left,
        startY: heroRect.top - stageRect.top,
        startW: heroRect.width,
        startH: heroRect.height,
        endX: aboutRect.left - stageRect.left,
        endY: aboutRect.top - stageRect.top,
        endScale: heroRect.width > 0 ? aboutRect.width / heroRect.width : 1,
      };
    };

    const applySize = () => {
      const { startW, startH } = getCoords();
      rig.style.width = `${startW}px`;
      rig.style.height = `${startH}px`;
    };

    applySize();

    if (reduced) {
      const { startX, startY } = getCoords();
      gsap.set(rig, { x: startX, y: startY, scale: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Gentle entrance of the 3D portrait in Hero
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 28, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out' }
      );

      // Build scrubbed travel timeline between Hero slot and About slot
      const buildTimeline = () => {
        const c = getCoords();
        rig.style.width = `${c.startW}px`;
        rig.style.height = `${c.startH}px`;

        const isCompact = window.innerWidth < 920;
        const midX = (c.startX + c.endX) / 2 + (isCompact ? 0 : -28);
        const midY = (c.startY + c.endY) / 2;
        const midScale = (1 + c.endScale) / 2;

        gsap.set(rig, {
          x: c.startX,
          y: c.startY,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          rotateZ: 0,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutSection,
            start: 'top 95%',
            end: 'top 22%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        tl.to(rig, {
          x: midX,
          y: midY,
          scale: midScale,
          rotateY: isCompact ? -4 : -9,
          rotateX: 3.5,
          rotateZ: isCompact ? 0 : -1.2,
          duration: 0.5,
          ease: 'none',
        }).to(rig, {
          x: c.endX,
          y: c.endY,
          scale: c.endScale,
          rotateY: 0,
          rotateX: 0,
          rotateZ: 0,
          duration: 0.5,
          ease: 'none',
        });

        return tl;
      };

      let travelTl = buildTimeline();
      let resizeTimer = null;

      const handleRefresh = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (travelTl) {
            if (travelTl.scrollTrigger) travelTl.scrollTrigger.kill();
            travelTl.kill();
          }
          travelTl = buildTimeline();
          ScrollTrigger.refresh();
        }, 100);
      };

      window.addEventListener('resize', handleRefresh);
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          handleRefresh();
        });
      }

      return () => {
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', handleRefresh);
      };
    }, stageRef);

    return () => ctx.revert();
  }, []);

  // Re-sync ScrollTrigger cleanly once portrait image loads
  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => clearTimeout(timer);
  }, [imgSrc]);

  return (
    <div ref={stageRef} className="hero-about-stage">
      <Hero heroSlotRef={heroSlotRef} />
      <About aboutSlotRef={aboutSlotRef} />

      {/* Single Shared 3D Portrait Rig travelling from Hero to About */}
      <div
        ref={rigRef}
        className="shared-portrait-rig"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="portrait-3d-frame">
          <div ref={cardRef} className="portrait-depth-card">
            <div className="portrait-back-layer" aria-hidden="true" />
            <div className="portrait-studio-glow" aria-hidden="true" />

            <div className="portrait-cutout-wrap">
              <img
                src={imgSrc}
                alt="Akmal Hassan — MERN Stack Developer"
                className="portrait-cutout-img"
                onError={() => setImgSrc('/images/akmal-portrait.jpg')}
              />
            </div>

            <div className="portrait-caption-tag">
              <span>
                <span className="portrait-caption-dot" aria-hidden="true" />
                Akmal Hassan
              </span>
              <span style={{ opacity: 0.78 }}>MERN Stack</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
