import { INSTRUCTORS_DATA } from '../data/yogaData';
import './Instructors.css';

function Instructors() {
  return (
    <section id="instructors" className="section section--cream instructors">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Our Instructors</span>
          <h2 className="section-title">Guided by Patient, Experienced Teachers</h2>
          <p className="section-subtitle">
            Each instructor brings years of dedicated personal practice, anatomical
            understanding, and calm attentiveness to every class.
          </p>
          <div className="instructors__notice">
            <span className="placeholder-tag">
              Placeholder Profiles — Ready to update with final faculty details
            </span>
          </div>
        </div>

        <div className="instructors__grid">
          {INSTRUCTORS_DATA.map((instructor) => (
            <article key={instructor.id} className="instructor-card">
              <div className="instructor-card__media">
                <img
                  src={instructor.photo}
                  alt={`${instructor.name} — ${instructor.role}`}
                  className="instructor-card__photo"
                  loading="lazy"
                />
              </div>

              <div className="instructor-card__body">
                <div className="instructor-card__head">
                  <h3 className="instructor-card__name">{instructor.name}</h3>
                  <p className="instructor-card__role">{instructor.role}</p>
                </div>

                <p className="instructor-card__intro">{instructor.intro}</p>

                <div className="instructor-card__meta">
                  <div className="instructor-card__meta-row">
                    <span className="instructor-card__label">Experience</span>
                    <span className="instructor-card__value">
                      {instructor.experience}
                    </span>
                  </div>
                  <div className="instructor-card__meta-row">
                    <span className="instructor-card__label">Certifications</span>
                    <span className="instructor-card__value">
                      {instructor.certifications}
                    </span>
                  </div>
                </div>

                <div className="instructor-card__specs">
                  <span className="instructor-card__label">Specializations</span>
                  <div className="instructor-card__tags">
                    {instructor.specializations.map((spec) => (
                      <span key={spec} className="instructor-card__tag">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <blockquote className="instructor-card__quote">
                  &ldquo;{instructor.philosophy}&rdquo;
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Instructors;
