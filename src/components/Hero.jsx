import heroImage from '../assets/hero-yoga.jpg';
import './Hero.css';

const WELLNESS_PILLARS = [
  {
    number: '01',
    title: 'Mindful Movement',
    description:
      'Breath-guided postures designed to restore joint mobility, build balanced strength, and cultivate steady posture.',
  },
  {
    number: '02',
    title: 'Breath & Nervous System Calm',
    description:
      'Classical pranayama and guided stillness that gently quiet mental fatigue and support restorative sleep.',
  },
  {
    number: '03',
    title: 'Small-Group Guidance',
    description:
      'Attentive, unhurried instruction tailored to your pace, comfort level, and everyday physical wellbeing.',
  },
];

function Hero({ onExploreClick, onCommunityClick }) {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src={heroImage}
          alt="Sunlit minimalist yoga sanctuary with natural wood floors and calm meditation space"
          className="hero__image"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content-wrap">
        <div className="hero__content">
          <span className="hero__eyebrow">Traditional Yoga &amp; Holistic Stillness</span>
          <h1 className="hero__title">
            Find Your Balance.
            <br />
            Discover Your Inner Peace.
          </h1>
          <p className="hero__description">
            Welcome to Prana Sanctuary — a quiet, sunlit haven dedicated to authentic
            hatha and vinyasa practice, conscious breathwork, and steady mindfulness.
            Whether stepping onto the mat for the first time or deepening a lifelong
            discipline, our studio nurtures both physical vitality and mental clarity.
          </p>

          <div className="hero__actions">
            <a
              href="#classes"
              className="btn btn--gold"
              onClick={onExploreClick}
            >
              Explore Our Classes
            </a>
            <a
              href="#enquiry"
              className="btn btn--outline-light"
              onClick={onCommunityClick}
            >
              Join Our Community
            </a>
          </div>
        </div>
      </div>

      {/* Introductory Wellness Pillars Strip */}
      <div className="hero__intro-band">
        <div className="container">
          <div className="hero__intro-grid">
            <div className="hero__intro-lead">
              <span className="hero__intro-label">Our Philosophy</span>
              <h2 className="hero__intro-heading">
                A grounded approach to physical and mental wellness
              </h2>
              <p className="hero__intro-copy">
                We teach yoga not as performance, but as a sustainable daily craft —
                uniting steady breath, thoughtful alignment, and quiet awareness.
              </p>
            </div>

            <div className="hero__pillars">
              {WELLNESS_PILLARS.map((pillar) => (
                <article key={pillar.number} className="hero__pillar-card">
                  <span className="hero__pillar-num">{pillar.number}</span>
                  <h3 className="hero__pillar-title">{pillar.title}</h3>
                  <p className="hero__pillar-desc">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
