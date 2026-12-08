import { portfolioData } from '../data/portfolio';
import { EditorialReveal } from './MotionPrimitives';

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Experience</span>
          <h2 id="experience-heading" className="section-heading">
            Internship Timeline
          </h2>
          <p className="section-kicker">Industry Training</p>
        </EditorialReveal>

        <ol className="timeline">
          {portfolioData.experience.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.08}>
              <li className="timeline-item">
                <div className="timeline-date-col">
                  <span className="timeline-index">INTERNSHIP {item.number}</span>
                  <div className="timeline-dates">
                    <div>{item.startDate}</div>
                    <div>— {item.endDate}</div>
                  </div>
                </div>

                <div className="timeline-body">
                  <h3 className="timeline-role">{item.position}</h3>
                  <p className="timeline-org">{item.organization}</p>

                  {item.description.trim().length > 0 ? (
                    <p className="timeline-desc">{item.description}</p>
                  ) : (
                    <p className="timeline-editable-note">
                      Responsibilities field configurable in portfolio data.
                    </p>
                  )}
                </div>
              </li>
            </EditorialReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
