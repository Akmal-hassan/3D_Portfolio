import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { prefersReducedMotion, registerGsapPlugins, scrollToSection } from '../animations/gsapConfig';

const { gsap } = registerGsapPlugins();

export default function Navbar() {
  const [onLightSurface, setOnLightSurface] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const updateSurfaceTheme = () => {
      if (location.pathname !== '/') {
        setOnLightSurface(true);
        return;
      }
      const heroEl = document.getElementById('home');
      const heroBottom = heroEl ? heroEl.offsetHeight - 90 : 520;
      const expEl = document.getElementById('experience');
      const expTop = expEl ? expEl.offsetTop - 80 : Infinity;
      const expBottom = expEl ? expEl.offsetTop + expEl.offsetHeight - 80 : Infinity;
      const y = window.scrollY;

      const inHero = y < heroBottom;
      const inExperience = y >= expTop && y < expBottom;
      setOnLightSurface(!inHero && !inExperience);
    };

    updateSurfaceTheme();
    window.addEventListener('scroll', updateSurfaceTheme, { passive: true });
    window.addEventListener('resize', updateSurfaceTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateSurfaceTheme);
      window.removeEventListener('resize', updateSurfaceTheme);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const sectionIds = profileData.navLinks.map((l) => l.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen || !drawerRef.current || prefersReducedMotion()) return;
    const links = drawerRef.current.querySelectorAll('.mobile-drawer-link');
    gsap.fromTo(drawerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(
      links,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power3.out' }
    );
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(id), 90);
      return;
    }
    scrollToSection(id);
  };

  return (
    <>
      <header className="navbar-wrap">
        <nav
          className={`navbar ${onLightSurface ? 'on-light' : ''}`}
          aria-label="Primary Navigation"
        >
          <a href="#home" className="nav-brand" onClick={(e) => handleNavClick(e, 'home')}>
            <span className="nav-brand-mark" aria-hidden="true">
              AH
            </span>
            <span>Akmal Hassan</span>
          </a>

          <ul className="nav-links">
            {profileData.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.id && location.pathname === '/' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href="#contact"
              className="nav-cta"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Let's Connect
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div ref={drawerRef} className="mobile-drawer" role="dialog" aria-modal="true">
          {profileData.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`mobile-drawer-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
