import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData, type TechCategory } from '../data/portfolio';
import {
  EditorialReveal,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

type IconKey = TechCategory['items'][number]['iconKey'];

function TechIcon({ iconKey }: { iconKey: IconKey }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2c-3.2 0-3 1.4-3 1.4V6h6v1H7.5S4 6.6 4 11s3.1 4.2 3.1 4.2H9v-2.4s-.1-2.8 2.8-2.8h4.4s2.6.04 2.6-2.5V4.4S19.2 2 12 2zm-1.6 1.9a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 22c3.2 0 3-1.4 3-1.4V18H9v-1h7.5s3.5.4 3.5-4-3.1-4.2-3.1-4.2H15v2.4s.1 2.8-2.8 2.8H7.8s-2.6-.04-2.6 2.5v3.1S4.8 22 12 22zm1.6-1.9a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'java':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 12h10v4a5 5 0 0 1-10 0v-4zm10 0h2a2 2 0 0 1 0 4h-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 8c0-1.5 1.5-2 1.5-3.5M13 8c0-1.5 1.5-2 1.5-3.5M5 21h12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 11v5.2c0 1.2-.7 1.8-1.7 1.8-.6 0-1.1-.2-1.4-.5M17 12.2c-.4-.7-1-1-1.8-1-1 0-1.7.5-1.7 1.4 0 .9.6 1.3 1.8 1.7l.7.2c1 .3 1.5.8 1.5 1.7 0 1-.8 1.8-2 1.8-1.1 0-1.9-.5-2.3-1.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'html':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 3l1.5 16L12 21l6.5-2L20 3H4z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8h7l-.3 3H9l.3 3.2L12 15l2.7-.8.2-2.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 3l1.5 16L12 21l6.5-2L20 3H4z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5h7l-4.5 3h4l-.4 3.5-2.6.8-2.6-.8-.2-1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'mysql':
    case 'oraclesql':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}

export function TechStack() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="stack" className="section" aria-labelledby="stack-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Technical Stack</span>
          <h2 id="stack-heading" className="section-heading">
            Core Technologies
          </h2>
          <p className="section-kicker">Languages, UI &amp; Data</p>
        </EditorialReveal>

        <div className="stack-groups">
          {portfolioData.techStack.map((category, categoryIdx) => (
            <EditorialReveal key={category.id} delay={categoryIdx * 0.06} className="stack-category">
              <div className="stack-category-header">
                <h3 className="stack-category-title">{category.label}</h3>
                <span className="stack-category-count">
                  0{category.items.length}
                </span>
              </div>

              {prefersReducedMotion ? (
                <ul className="stack-grid">
                  {category.items.map((item) => (
                    <li key={item.name} className="stack-item">
                      <span className="stack-icon-wrap">
                        <TechIcon iconKey={item.iconKey} />
                      </span>
                      <span className="stack-item-name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <motion.ul
                  className="stack-grid"
                  variants={staggerContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {category.items.map((item) => (
                    <motion.li
                      key={item.name}
                      className="stack-item"
                      variants={staggerItemVariants}
                    >
                      <span className="stack-icon-wrap">
                        <TechIcon iconKey={item.iconKey} />
                      </span>
                      <span className="stack-item-name">{item.name}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
