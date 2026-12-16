import { useState } from 'react';
import { YOGA_CLASSES_DATA } from '../data/yogaData';
import './EnquiryForm.css';

const INITIAL_FORM_STATE = {
  fullName: '',
  phone: '',
  email: '',
  age: '',
  contactMethod: 'WhatsApp',
  preferredTime: 'Morning (8:00 AM – 12:00 PM)',
  message: '',
  consent: false,
};

function EnquiryForm({
  preferredClass,
  onPreferredClassChange,
  enquiryType,
  onEnquiryTypeChange,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (formData.age.trim() !== '') {
      const numericAge = Number(formData.age);
      if (Number.isNaN(numericAge) || numericAge < 5 || numericAge > 110) {
        nextErrors.age = 'Please enter a valid age or leave this field blank.';
      }
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message =
        'Please share a short note about your goals, schedule preferences, or question (at least 10 characters).';
    }

    if (!formData.consent) {
      nextErrors.consent =
        'Please confirm consent so our team may contact you regarding your enquiry.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }

    if (status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('loading');

    // Simulated async submission so visitors see clear loading and confirmation states.
    setTimeout(() => {
      setSubmittedSummary({
        name: formData.fullName.trim(),
        enquiryType,
        preferredClass,
        contactMethod: formData.contactMethod,
        preferredTime: formData.preferredTime,
      });
      setStatus('success');
      setFormData(INITIAL_FORM_STATE);
    }, 650);
  };

  return (
    <section id="enquiry" className="section section--white enquiry">
      <div className="container">
        <div className="enquiry__layout">
          <div className="enquiry__info">
            <span className="section-eyebrow">Registration &amp; Guidance</span>
            <h2 className="section-title">
              Join a Class or Speak With an Instructor
            </h2>
            <p className="enquiry__lead">
              Whether you are ready to reserve your mat, have questions about a yoga
              method, want details on batch schedules and fees, or would like a gentle
              introductory conversation on general wellness, we are happy to guide you.
            </p>

            <div className="enquiry__topics">
              <h3 className="enquiry__topics-title">How we can help</h3>
              <ul className="enquiry__topics-list">
                <li>Register your interest for upcoming group or beginner batches</li>
                <li>Clarify differences between Hatha, Vinyasa, Pranayama &amp; Restorative</li>
                <li>Request an introductory discussion on general posture or wellness goals</li>
                <li>Receive full timetable options and monthly fee details</li>
              </ul>
            </div>

            <div className="enquiry__privacy-box" role="note">
              <h4 className="enquiry__privacy-title">
                Thoughtful Health &amp; Privacy Note
              </h4>
              <p className="enquiry__privacy-text">
                Please do not submit detailed medical records, diagnoses, or sensitive
                health histories in this general form. Any personal wellness or mobility
                considerations are discussed privately with our qualified instructors or
                appropriate healthcare professionals.
              </p>
            </div>
          </div>

          <div className="enquiry__form-card">
            {status === 'success' && submittedSummary ? (
              <div className="enquiry__success" role="status">
                <span className="enquiry__success-badge">Enquiry Received</span>
                <h3 className="enquiry__success-title">
                  Thank you, {submittedSummary.name}.
                </h3>
                <p className="enquiry__success-body">
                  We have received your{' '}
                  <strong>{submittedSummary.enquiryType.toLowerCase()}</strong> enquiry
                  for <strong>{submittedSummary.preferredClass}</strong>. Our studio
                  coordinator will reach out via{' '}
                  <strong>{submittedSummary.contactMethod}</strong> during your
                  preferred window ({submittedSummary.preferredTime}).
                </p>
                <button
                  type="button"
                  className="btn btn--outline-dark btn--sm"
                  onClick={() => setStatus('idle')}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form className="enquiry__form" onSubmit={handleSubmit} noValidate>
                <h3 className="enquiry__form-heading">
                  Class Registration &amp; Enquiry Form
                </h3>

                {status === 'error' && Object.keys(errors).length > 0 && (
                  <div className="enquiry__alert-error" role="alert">
                    Please review the highlighted fields below before submitting your
                    enquiry.
                  </div>
                )}

                <div className="enquiry__grid">
                  <div className="enquiry__field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      required
                    />
                    {errors.fullName && (
                      <span className="enquiry__error-msg">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="phone">Phone / WhatsApp Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98000 00000"
                      aria-invalid={Boolean(errors.phone)}
                      required
                    />
                    {errors.phone && (
                      <span className="enquiry__error-msg">{errors.phone}</span>
                    )}
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      required
                    />
                    {errors.email && (
                      <span className="enquiry__error-msg">{errors.email}</span>
                    )}
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="age">Age (Optional)</label>
                    <input
                      id="age"
                      name="age"
                      type="number"
                      min="5"
                      max="110"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="e.g., 32"
                      aria-invalid={Boolean(errors.age)}
                    />
                    {errors.age && (
                      <span className="enquiry__error-msg">{errors.age}</span>
                    )}
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="preferredClass">Preferred Yoga Class *</label>
                    <select
                      id="preferredClass"
                      name="preferredClass"
                      value={preferredClass}
                      onChange={(e) => onPreferredClassChange(e.target.value)}
                    >
                      {YOGA_CLASSES_DATA.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                      <option value="Not Sure — Need Guidance">
                        Not Sure — Need Guidance
                      </option>
                    </select>
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="enquiryType">Enquiry Type *</label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      value={enquiryType}
                      onChange={(e) => onEnquiryTypeChange(e.target.value)}
                    >
                      <option value="Class Registration">Class Registration</option>
                      <option value="Yoga Doubts">Yoga Doubts</option>
                      <option value="General Wellness Discussion">
                        General Wellness Discussion
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="contactMethod">Preferred Contact Method *</label>
                    <select
                      id="contactMethod"
                      name="contactMethod"
                      value={formData.contactMethod}
                      onChange={handleChange}
                    >
                      <option value="Phone">Phone Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>

                  <div className="enquiry__field">
                    <label htmlFor="preferredTime">Preferred Time for Contact *</label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                    >
                      <option value="Morning (8:00 AM – 12:00 PM)">
                        Morning (8:00 AM – 12:00 PM)
                      </option>
                      <option value="Afternoon (12:00 PM – 4:00 PM)">
                        Afternoon (12:00 PM – 4:00 PM)
                      </option>
                      <option value="Evening (4:00 PM – 8:00 PM)">
                        Evening (4:00 PM – 8:00 PM)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="enquiry__field enquiry__field--full">
                  <label htmlFor="message">Message or Question *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what you are looking for — preferred batch timings, beginner questions, fee enquiry, or a general wellness chat..."
                    aria-invalid={Boolean(errors.message)}
                    required
                  />
                  {errors.message && (
                    <span className="enquiry__error-msg">{errors.message}</span>
                  )}
                </div>

                <div className="enquiry__consent">
                  <label className="enquiry__checkbox-label">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                    />
                    <span>
                      I consent to Prana Sanctuary contacting me regarding my yoga
                      enquiry via my preferred contact method. I understand no medical
                      records are collected through this form. *
                    </span>
                  </label>
                  {errors.consent && (
                    <span className="enquiry__error-msg">{errors.consent}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn--primary enquiry__submit"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnquiryForm;
