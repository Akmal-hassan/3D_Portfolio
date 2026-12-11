import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import { profileData } from '../data/profile';
import { runHeroEntrance } from '../animations/scrollAnimations';
import { scrollToSection } from '../animations/gsapConfig';
import { useDevicePerformance, useInView } from '../hooks/useDevicePerformance';

const HeroScene = lazy(() => import('../three/Scene'));

export default function Hero({ heroSlotRef }) {
  const heroRef = useRef(null);
  const inView = useInView(heroRef, '120px');
  const { isMobile, prefersReducedMotion, dpr } = useDevicePerformance();

  useEffect(() => {
    return runHeroEntrance(heroRef);
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero-section section-dark">
      {/* Subtle Three.js Studio Backdrop */}
      <div className="hero-canvas-layer" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene
            inView={inView}
            isMobile={isMobile}
            dpr={dpr}
            reducedMotion={prefersReducedMotion}
          />
        </Suspense>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-eyebrow hero-anim-badge">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span>{profileData.hero.eyebrow}</span>
          </div>

          <h1 className="hero-name hero-anim-title">{profileData.hero.heading}</h1>

          <div className="hero-role-row hero-anim-identity">
            <span className="hero-role">{profileData.hero.role}</span>
            <span className="hero-role-badge">{profileData.availability}</span>
          </div>

          <p className="hero-description hero-anim-subtitle">
            {profileData.hero.description}
          </p>

          <div className="hero-cta-row">
            <Button
              variant="primary"
              className="hero-anim-cta"
              onClick={() => scrollToSection('projects')}
            >
              {profileData.hero.primaryCta}
              <ArrowRight size={17} />
            </Button>

            <Button
              variant="secondary"
              className="hero-anim-cta"
              onClick={() => scrollToSection('contact')}
            >
              {profileData.hero.secondaryCta}
            </Button>
          </div>

          <div className="hero-meta-bar hero-anim-footer">
            <div className="social-row">
              <a
                href={profileData.contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={profileData.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={profileData.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="WhatsApp"
              >
                <MessageCircle size={17} />
              </a>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="social-icon-btn"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>

            <span className="hero-location-note">
              Based in {profileData.location} · Scroll to explore
            </span>
          </div>
        </div>

        {/* Measured starting target for the shared 3D portrait */}
        <div ref={heroSlotRef} className="hero-portrait-slot" aria-hidden="true" />
      </div>
    </section>
  );
}
