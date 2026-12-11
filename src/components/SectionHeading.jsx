export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  className = '',
}) {
  return (
    <div className={`section-header gsap-reveal ${centered ? 'centered' : ''} ${className}`.trim()}>
      {eyebrow && (
        <span className="section-eyebrow">
          <span className="section-eyebrow-rule" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
