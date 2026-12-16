import { useState } from 'react';
import Logo from './Logo';
import { CENTER_INFO } from '../data/yogaData';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Instructors', href: '#instructors' },
  { label: 'Yoga Classes', href: '#classes' },
  { label: 'Student Reviews', href: '#reviews' },
  { label: 'Enquiry & Registration', href: '#enquiry' },
  { label: 'Contact Us', href: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <a href="#home" aria-label="Prana Sanctuary Home">
              <Logo variant="light" />
            </a>
            <p className="footer__intro">
              A calm, welcoming space for traditional yoga, conscious breathwork, and
              mindful living. Guided small-group sessions rooted in balance, discipline,
              and compassionate teaching.
            </p>
            <div className="footer__socials" aria-label="Social media links">
              <a
                href={CENTER_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Instagram (Placeholder link)"
              >
                Instagram
              </a>
              <a
                href={CENTER_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="YouTube (Placeholder link)"
              >
                YouTube
              </a>
              <a
                href={CENTER_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Facebook (Placeholder link)"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Quick Navigation</h3>
            <ul className="footer__links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Studio Contact</h3>
            <ul className="footer__contact-list">
              <li>
                <span className="footer__contact-label">Address</span>
                <span>{CENTER_INFO.address}</span>
              </li>
              <li>
                <span className="footer__contact-label">Phone</span>
                <a href={`tel:${CENTER_INFO.phoneHref}`} className="footer__link">
                  {CENTER_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="footer__contact-label">WhatsApp</span>
                <a
                  href={`https://wa.me/${CENTER_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  {CENTER_INFO.whatsappDisplay}
                </a>
              </li>
              <li>
                <span className="footer__contact-label">Email</span>
                <a href={`mailto:${CENTER_INFO.email}`} className="footer__link">
                  {CENTER_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {CURRENT_YEAR} {CENTER_INFO.name}. All rights reserved. (Placeholder
            studio details for demonstration)
          </p>
          <div className="footer__legal">
            <button
              type="button"
              className="footer__legal-btn"
              onClick={() => setIsPrivacyOpen(true)}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {isPrivacyOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsPrivacyOpen(false);
          }}
        >
          <div className="modal-dialog">
            <button
              type="button"
              className="modal-close"
              aria-label="Close privacy policy"
              onClick={() => setIsPrivacyOpen(false)}
            >
              &times;
            </button>
            <span className="section-eyebrow">Studio Policy</span>
            <h3 id="privacy-modal-title" className="footer__modal-title">
              Privacy Policy
            </h3>
            <div className="footer__modal-body">
              <p>
                {CENTER_INFO.name} respects your privacy and handles all personal enquiry
                details with care. Contact details submitted through our registration and
                enquiry form are used solely to respond to your class questions, share
                schedules, or arrange an introductory wellness conversation.
              </p>
              <p>
                <strong>Health &amp; Wellness Confidentiality:</strong> We intentionally do
                not collect detailed medical records or sensitive clinical histories
                online. Any general physical comfort or wellness considerations are
                discussed privately with a qualified yoga instructor or appropriate
                healthcare professional.
              </p>
              <p>
                For questions or to request removal of your enquiry details, please
                contact us at{' '}
                <a href={`mailto:${CENTER_INFO.email}`} className="footer__modal-email">
                  {CENTER_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
