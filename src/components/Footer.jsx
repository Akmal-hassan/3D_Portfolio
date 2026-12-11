import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { profileData } from '../data/profile';
import { scrollToSection } from '../animations/gsapConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer section-dark">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>{profileData.name}</h3>
            <p>{profileData.title} · {profileData.location}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            {profileData.navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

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
        </div>

        <div className="footer-bottom">
          <p>© {year} {profileData.name}. Designed & engineered with care.</p>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => scrollToSection('top')}
          >
            <ArrowUp size={15} />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
