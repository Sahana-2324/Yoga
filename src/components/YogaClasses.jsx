import { YOGA_CLASSES_DATA } from '../data/yogaData';
import './YogaClasses.css';

function YogaClasses({ onEnquireClass }) {
  return (
    <section id="classes" className="section section--white classes">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Yoga Classes &amp; Methods</span>
          <h2 className="section-title">Practices Tailored to Your Rhythm</h2>
          <p className="section-subtitle">
            Explore our six core disciplines — from gentle, restorative stillness to
            breath-led movement and foundational beginner guidance.
          </p>
        </div>

        <div className="classes__grid">
          {YOGA_CLASSES_DATA.map((yogaClass) => (
            <article key={yogaClass.id} className="class-card">
              <div className="class-card__media">
                <img
                  src={yogaClass.image}
                  alt={`${yogaClass.name} session at Prana Sanctuary`}
                  className="class-card__img"
                  loading="lazy"
                />
                <span className="class-card__duration">{yogaClass.duration}</span>
              </div>

              <div className="class-card__body">
                <div className="class-card__top">
                  <span className="class-card__level">{yogaClass.level}</span>
                  <h3 className="class-card__title">{yogaClass.name}</h3>
                </div>

                <p className="class-card__desc">{yogaClass.description}</p>

                <div className="class-card__benefits">
                  <span className="class-card__benefits-label">
                    Benefits &amp; Purpose
                  </span>
                  <p className="class-card__benefits-text">{yogaClass.benefits}</p>
                </div>

                <div className="class-card__footer">
                  <button
                    type="button"
                    className="btn btn--outline-dark btn--sm class-card__btn"
                    onClick={() => onEnquireClass(yogaClass.name)}
                  >
                    Enquire Now
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default YogaClasses;
