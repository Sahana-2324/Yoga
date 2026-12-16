import { CENTER_INFO } from '../data/yogaData';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="section section--cream contact">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Contact Us</span>
          <h2 className="section-title">Visit the Studio</h2>
          <p className="section-subtitle">
            Drop by for a quiet tour of our practice hall, reach out on WhatsApp or
            phone, or write to us with any questions about joining.
          </p>
          <div className="contact__notice">
            <span className="placeholder-tag">
              Placeholder Contact Details — Replace with final studio address &amp;
              numbers
            </span>
          </div>
        </div>

        <div className="contact__grid">
          <div className="contact__card">
            <h3 className="contact__center-name">{CENTER_INFO.name}</h3>

            <div className="contact__details">
              <div className="contact__item">
                <span className="contact__label">Address</span>
                <p className="contact__value">{CENTER_INFO.address}</p>
              </div>

              <div className="contact__item">
                <span className="contact__label">Phone</span>
                <a
                  href={`tel:${CENTER_INFO.phoneHref}`}
                  className="contact__link"
                >
                  {CENTER_INFO.phoneDisplay}
                </a>
              </div>

              <div className="contact__item">
                <span className="contact__label">WhatsApp</span>
                <a
                  href={`https://wa.me/${CENTER_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  Message on WhatsApp ({CENTER_INFO.whatsappDisplay})
                </a>
              </div>

              <div className="contact__item">
                <span className="contact__label">Email</span>
                <a
                  href={`mailto:${CENTER_INFO.email}`}
                  className="contact__link"
                >
                  {CENTER_INFO.email}
                </a>
              </div>

              <div className="contact__item">
                <span className="contact__label">Opening Hours</span>
                <ul className="contact__hours">
                  {CENTER_INFO.hours.map((slot) => (
                    <li key={slot.days} className="contact__hours-row">
                      <span className="contact__hours-days">{slot.days}</span>
                      <span className="contact__hours-time">{slot.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="contact__quick-actions">
              <a
                href={`tel:${CENTER_INFO.phoneHref}`}
                className="btn btn--primary btn--sm"
              >
                Call Studio
              </a>
              <a
                href={`https://wa.me/${CENTER_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark btn--sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="contact__map-wrap">
            <iframe
              title="Prana Sanctuary Yoga Center Location Map"
              src={CENTER_INFO.mapEmbedUrl}
              className="contact__map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact__map-caption">
              <span>Placeholder map pin — update coordinates with studio location</span>
              <a
                href={CENTER_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__map-link"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
