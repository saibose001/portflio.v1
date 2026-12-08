import { portfolioData } from '../data/portfolio';
import { EditorialReveal } from './MotionPrimitives';

export function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Recognition</span>
          <h2 id="achievements-heading" className="section-heading">
            Achievements &amp; Certifications
          </h2>
          <p className="section-kicker">Credentials &amp; Awards</p>
        </EditorialReveal>

        <ol className="achievements-list">
          {portfolioData.achievements.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.06}>
              <li className="achievement-row">
                <span className="achievement-num">{item.number}</span>
                <div className="achievement-main">
                  <h3 className="achievement-title">{item.title}</h3>
                  <p className="achievement-org">{item.organization}</p>
                </div>
                <span className="achievement-type">{item.category}</span>
              </li>
            </EditorialReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
