import { portfolioData } from '../data/portfolio';
import { EditorialReveal } from './MotionPrimitives';

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Education</span>
          <h2 id="education-heading" className="section-heading">
            Academic Background
          </h2>
          <p className="section-kicker">Undergraduate Degree</p>
        </EditorialReveal>

        <EditorialReveal>
          <article className="education-card">
            <div className="education-header">
              <div>
                <h3 className="education-degree">
                  {education.degree} — {education.department}
                </h3>
                <p className="education-dept">{education.college}</p>
              </div>
              <span className="education-year-badge">
                Completion {education.completionYear}
              </span>
            </div>

            <dl className="education-meta-grid">
              <div className="education-meta-item">
                <dt className="mono-label">Degree</dt>
                <dd className="education-meta-value">{education.degree}</dd>
              </div>
              <div className="education-meta-item">
                <dt className="mono-label">Department</dt>
                <dd className="education-meta-value">{education.department}</dd>
              </div>
              <div className="education-meta-item">
                <dt className="mono-label">CGPA</dt>
                <dd className="education-meta-value">{education.cgpa}</dd>
              </div>
            </dl>
          </article>
        </EditorialReveal>
      </div>
    </section>
  );
}
