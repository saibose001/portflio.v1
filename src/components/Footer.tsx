import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © 2026 {personal.displayName} — {personal.location}
        </p>

        <a href="#about" className="footer-top-link">
          <span>Back to Top</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
