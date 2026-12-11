import { lazy, Suspense, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { useDevicePerformance, useInView } from '../hooks/useDevicePerformance';

const ContactBgScene = lazy(() => import('../three/ContactBgScene'));

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, '150px');
  const { dpr, prefersReducedMotion, isMobile } = useDevicePerformance();

  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please complete all fields before sending your message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address so I can reply directly.',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `Thanks ${trimmedName} — your message "${trimmedSubject}" is ready in your mail client, or connect directly via WhatsApp.`,
    });

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${trimmedSubject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profileData.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setForm(INITIAL_FORM);
  };

  const channels = [
    {
      label: 'Email',
      value: profileData.contact.email,
      href: `mailto:${profileData.contact.email}`,
      icon: Mail,
      canCopy: true,
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: profileData.contact.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      value: 'Repositories & Source Code',
      href: profileData.contact.githubUrl,
      icon: Github,
    },
    {
      label: 'WhatsApp',
      value: profileData.contact.whatsappNumber,
      href: profileData.contact.whatsappUrl,
      icon: MessageCircle,
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="section section-warm contact-section">
      {!isMobile && (
        <div className="contact-bg-canvas" aria-hidden="true">
          <Suspense fallback={null}>
            <ContactBgScene
              inView={inView}
              dpr={dpr}
              reducedMotion={prefersReducedMotion}
            />
          </Suspense>
        </div>
      )}

      <div className="container">
        <SectionHeading
          eyebrow="07 · Contact"
          title={profileData.contact.heading}
          subtitle={profileData.contact.subtitle}
        />

        <div className="contact-grid">
          <div className="contact-channels gsap-stagger-group">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.label} className="contact-channel-card gsap-stagger-item">
                  <a
                    href={ch.href}
                    target={ch.label === 'Email' ? undefined : '_blank'}
                    rel={ch.label === 'Email' ? undefined : 'noreferrer'}
                    className="contact-channel-left"
                  >
                    <div className="contact-channel-icon">
                      <Icon size={19} />
                    </div>
                    <div>
                      <div className="contact-channel-label">{ch.label}</div>
                      <div className="contact-channel-value">{ch.value}</div>
                    </div>
                  </a>

                  {ch.canCopy && (
                    <button
                      type="button"
                      className="copy-pill-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="contact-form-card gsap-reveal">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Akmal Hassan"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="MERN Web Application / SaaS Inquiry"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Share your goals, timeline, and product details..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`form-feedback ${status.type}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div>
                <Button type="submit" variant="primary">
                  <Send size={16} />
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
