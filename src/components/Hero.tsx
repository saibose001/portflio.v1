import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function Hero() {
  const [imageMissing, setImageMissing] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { personal, education } = portfolioData;

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section id="about" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <motion.div className="hero-top-bar" {...fadeProps(0.04)}>
          <div className="hero-identity-row">
            <span className="hero-name-tag">{personal.fullName}</span>
            <span className="mono-label" aria-hidden="true">
              /
            </span>
            <span className="hero-role-tag">{personal.role}</span>
          </div>
          <div className="hero-location-tag">
            <MapPin size={14} aria-hidden="true" />
            <span>{personal.location}</span>
          </div>
        </motion.div>

        <div className="hero-grid">
          <div className="hero-content">
            <motion.h1 id="hero-heading" className="hero-headline" {...fadeProps(0.1)}>
              {personal.headline}
            </motion.h1>

            <motion.p className="hero-intro" {...fadeProps(0.18)}>
              {personal.introduction}
            </motion.p>

            <motion.div className="hero-actions" {...fadeProps(0.24)}>
              <a href="#projects" className="btn btn-primary">
                <span>View Projects</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={15} aria-hidden="true" />
                <span>Contact</span>
              </a>
              <a href="#resume" className="btn btn-ghost">
                <FileText size={15} aria-hidden="true" />
                <span>Resume</span>
              </a>
            </motion.div>

            <motion.dl className="hero-facts" {...fadeProps(0.3)}>
              <div className="hero-fact-item">
                <dt className="hero-fact-label">Institution</dt>
                <dd className="hero-fact-value">{education.college}</dd>
              </div>
              <div className="hero-fact-item">
                <dt className="hero-fact-label">Degree</dt>
                <dd className="hero-fact-value">
                  {education.degree} — CSE ({education.completionYear})
                </dd>
              </div>
              <div className="hero-fact-item">
                <dt className="hero-fact-label">Academic Standing</dt>
                <dd className="hero-fact-value">CGPA {education.cgpa}</dd>
              </div>
            </motion.dl>
          </div>

          <motion.aside
            className="portrait-frame"
            aria-label="Profile photograph"
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20, scale: 0.985 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  transition: { duration: 0.7, delay: 0.16, ease: EDITORIAL_EASE },
                })}
          >
            <div className="portrait-media">
              {!imageMissing ? (
                <img
                  src={personal.profileImagePath}
                  alt={personal.profileImageAlt}
                  className="portrait-img"
                  onError={() => setImageMissing(true)}
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth === 0) {
                      setImageMissing(true);
                    }
                  }}
                />
              ) : (
                <div className="portrait-placeholder" role="img" aria-label="Profile photograph placeholder">
                  <div className="portrait-placeholder-top">
                    <span>Portrait Frame</span>
                    <span>4 : 5</span>
                  </div>
                  <div className="portrait-monogram-box">
                    <div className="portrait-monogram" aria-hidden="true">
                      SBM
                    </div>
                    <p className="portrait-placeholder-caption">
                      Photograph pending. Add image at{' '}
                      <code>public{personal.profileImagePath}</code>
                    </p>
                  </div>
                  <div className="portrait-placeholder-top">
                    <span>{personal.location}</span>
                    <span>2026</span>
                  </div>
                </div>
              )}
            </div>
            <div className="portrait-footer">
              <span>{personal.displayName}</span>
              <span>{personal.displayRole}</span>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
