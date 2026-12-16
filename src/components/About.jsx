import studioImage from '../assets/about-studio.jpg';
import mindfulnessImage from '../assets/about-mindfulness.jpg';
import './About.css';

const YOGA_BENEFITS = [
  {
    title: 'Postural Strength & Flexibility',
    detail:
      'Gradually releases tension in the spine, hips, and shoulders while building steady core support.',
  },
  {
    title: 'Calmer Breath & Mental Clarity',
    detail:
      'Regulated breathing techniques quiet everyday restlessness and support sharper focus.',
  },
  {
    title: 'Mindful Discipline & Routine',
    detail:
      'Consistent practice fosters patience, self-awareness, and an unhurried daily rhythm.',
  },
  {
    title: 'Supportive Sangha Community',
    detail:
      'Practice alongside welcoming neighbours and attentive instructors in a non-competitive space.',
  },
];

function About() {
  return (
    <section id="about" className="section section--white about">
      <div className="container">
        <div className="about__layout">
          <div className="about__media">
            <figure className="about__fig-main">
              <img
                src={studioImage}
                alt="Sunlit yoga studio hall with natural cork mats and warm wood beams"
                className="about__img"
                loading="lazy"
              />
            </figure>
            <figure className="about__fig-accent">
              <img
                src={mindfulnessImage}
                alt="Quiet meditation corner with linen bolster, stoneware tea cup, and morning light"
                className="about__img"
                loading="lazy"
              />
              <figcaption className="about__caption">
                Quiet reflection corner in our morning hall
              </figcaption>
            </figure>
          </div>

          <div className="about__content">
            <span className="section-eyebrow">About Our Yoga Center</span>
            <h2 className="section-title">
              Rooted in timeless lineage, built for everyday life
            </h2>

            <div className="about__story">
              <p>
                Founded in 2018 as a modest neighbourhood practice hall (placeholder
                history), Prana Sanctuary began with a simple intention: to preserve
                traditional yoga as an accessible, unhurried discipline for modern living.
                Over the years, our sunlit timber studio has grown into a trusted space
                where students gather to move mindfully, breathe deeply, and reconnect
                with steadiness.
              </p>
              <p>
                Our approach honors classical alignment, breath-synchronized movement,
                and quiet meditation — free from mirrored pressure or competitive
                pacing. Every body, age, and experience level is met with patience and
                thoughtful guidance.
              </p>
            </div>

            <div className="about__mv-grid">
              <div className="about__mv-card">
                <h3 className="about__mv-title">Our Mission</h3>
                <p className="about__mv-text">
                  To offer grounded, safe, and authentic yoga education that nurtures
                  physical resilience, mental calm, and compassionate community.
                </p>
              </div>
              <div className="about__mv-card">
                <h3 className="about__mv-title">Our Vision</h3>
                <p className="about__mv-text">
                  A community where mindful movement and conscious breathing become an
                  enduring anchor for lifelong health and inner equilibrium.
                </p>
              </div>
            </div>

            <div className="about__benefits">
              <h3 className="about__benefits-heading">
                Benefits of Practising With Us
              </h3>
              <div className="about__benefits-grid">
                {YOGA_BENEFITS.map((benefit) => (
                  <div key={benefit.title} className="about__benefit-item">
                    <span className="about__benefit-dot" aria-hidden="true" />
                    <div>
                      <h4 className="about__benefit-title">{benefit.title}</h4>
                      <p className="about__benefit-desc">{benefit.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
