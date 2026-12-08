import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData, type ConnectLink } from '../data/portfolio';
import { EditorialReveal } from './MotionPrimitives';

function ConnectIcon({ icon }: { icon: ConnectLink['icon'] }) {
  switch (icon) {
    case 'github':
      return <Github size={18} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin size={18} aria-hidden="true" />;
    case 'mail':
      return <Mail size={18} aria-hidden="true" />;
  }
}

export function Contact() {
  const { connect } = portfolioData;

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Connect</span>
          <h2 id="contact-heading" className="section-heading">
            Get in Touch
          </h2>
          <p className="section-kicker">Direct Channels</p>
        </EditorialReveal>

        <div className="connect-layout">
          <EditorialReveal>
            <h3 className="connect-headline">{connect.headline}</h3>
            <p className="connect-supporting" style={{ marginTop: '1rem' }}>
              {connect.supportingText}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <ul className="connect-links-list">
              {connect.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="connect-link-row"
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <div className="connect-link-left">
                      <span className="connect-icon-box">
                        <ConnectIcon icon={link.icon} />
                      </span>
                      <div>
                        <div className="connect-link-label">{link.label}</div>
                        <div className="connect-link-handle">{link.handle}</div>
                      </div>
                    </div>

                    <ArrowUpRight size={18} className="connect-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
