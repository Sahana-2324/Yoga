import './Logo.css';

/**
 * Clean placeholder SVG logo for the yoga center.
 * Replace the SVG mark or text below when the final studio logo is ready.
 */
function Logo({ variant = 'dark', showSubtitle = true }) {
  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="24"
            cy="24"
            r="22"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />
          <path
            d="M24 10C19.8 16.5 18.2 22.5 24 31C29.8 22.5 28.2 16.5 24 10Z"
            stroke="#A98650"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M24 31C16.5 28.5 11.5 22.8 11.5 16.2C17.2 17.8 21.4 22.8 24 31Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 31C31.5 28.5 36.5 22.8 36.5 16.2C30.8 17.8 26.6 22.8 24 31Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 35.5C18 33.5 30 33.5 33.5 35.5"
            stroke="#A98650"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">Prana Sanctuary</span>
        {showSubtitle && (
          <span className="brand-logo__tagline">Yoga &amp; Mindfulness</span>
        )}
      </span>
    </span>
  );
}

export default Logo;
