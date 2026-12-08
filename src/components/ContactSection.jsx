import { ArrowUpRight, Mail, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { InkText } from './InkText';

export function ContactSection() {
  const {
    heading,
    japaneseHeading,
    subheading,
    name,
    role,
    location,
    email,
    availability,
    socials,
  } = PORTFOLIO_CONFIG.contact;

  return (
    <footer id="contact" className="contact-section">
      <div className="contact-inner">
        <div className="contact-header">
          <InkText as="span" variant="fade" delay={60} className="contact-jp-kicker">
            {japaneseHeading}
          </InkText>
          <h2 className="contact-title">
            <InkText as="span" variant="ink" delay={140}>
              {heading}
            </InkText>
          </h2>
          <InkText as="p" variant="fade" delay={300} className="contact-subtitle">
            {subheading}
          </InkText>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Personal Details */}
          <div className="contact-info-list">
            <div>
              <div className="contact-item-label">Name & Role</div>
              <div className="contact-item-value">
                {name} — {role}
              </div>
            </div>

            <div>
              <div className="contact-item-label">Email</div>
              <a href={`mailto:${email}`} className="contact-item-value">
                <Mail
                  size={18}
                  style={{ display: 'inline', verticalAlign: 'middle', marginRight: '10px' }}
                />
                {email}
              </a>
            </div>

            <div>
              <div className="contact-item-label">Location & Status</div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.98rem',
                  color: '#d9cbbd',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  marginTop: '4px',
                }}
              >
                <span>
                  <MapPin
                    size={15}
                    style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }}
                  />
                  {location}
                </span>
                <span>
                  <Sparkles
                    size={15}
                    style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }}
                  />
                  {availability}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Social Links */}
          <div className="contact-socials-box">
            <div className="contact-item-label">Digital Channels</div>
            <div className="contact-social-links">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-row"
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.98rem' }}>{social.label}</div>
                    <div style={{ fontSize: '0.82rem', color: '#a8927c' }}>{social.handle}</div>
                  </div>
                  <ArrowUpRight size={18} color="#d6b698" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-footer-bar">
          <span>
            © {new Date().getFullYear()} {name}. Crafted with ink & patience.
          </span>
          <span style={{ fontFamily: 'var(--font-jp)', letterSpacing: '0.18em' }}>
            一期一会
          </span>
        </div>
      </div>
    </footer>
  );
}