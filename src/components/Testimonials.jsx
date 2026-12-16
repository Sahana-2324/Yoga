import { useRef, useState } from 'react';
import { INITIAL_SAMPLE_TESTIMONIALS } from '../data/yogaData';
import './Testimonials.css';

function StarRating({ rating }) {
  if (!rating) return null;
  return (
    <div
      className="testimonial-card__stars"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`testimonial-card__star ${
            star <= rating ? 'is-filled' : ''
          }`}
          aria-hidden="true"
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'YS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Testimonials() {
  const [reviews, setReviews] = useState(INITIAL_SAMPLE_TESTIMONIALS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    status: 'Current Student',
    rating: '5',
    review: '',
  });
  const [formError, setFormError] = useState('');

  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    const cardWidth = 370;
    trackRef.current.scrollBy({
      left: direction * cardWidth,
      behavior: 'smooth',
    });
  };

  const handleOpenModal = () => {
    setFormError('');
    setSubmitSuccess(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedReview = formData.review.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (trimmedReview.length < 15) {
      setFormError(
        'Please share a brief reflection (at least 15 characters) about your experience.'
      );
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const parsedRating = formData.rating ? Number(formData.rating) : null;
      const newEntry = {
        id: `student-${Date.now()}`,
        name: trimmedName,
        initials: getInitials(trimmedName),
        status: formData.status,
        rating: parsedRating,
        review: trimmedReview,
        isSample: false,
      };

      setReviews((prev) => [newEntry, ...prev]);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        status: 'Current Student',
        rating: '5',
        review: '',
      });

      if (trackRef.current) {
        trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }, 450);
  };

  return (
    <section id="reviews" className="section section--beige testimonials">
      <div className="container">
        <div className="testimonials__header">
          <div className="section-header testimonials__header-text">
            <span className="section-eyebrow">Student Reviews</span>
            <h2 className="section-title">Reflections From Our Community</h2>
            <p className="section-subtitle">
              Hear how consistent practice, gentle breathwork, and mindful guidance
              support current and former students in daily life.
            </p>
            <div className="testimonials__sample-note">
              <span className="placeholder-tag">
                Sample Testimonials Displayed — Placeholder examples until verified
                student feedback is added
              </span>
            </div>
          </div>

          <div className="testimonials__controls">
            <div className="testimonials__arrows" aria-label="Scroll testimonials">
              <button
                type="button"
                className="testimonials__arrow-btn"
                aria-label="Scroll to previous reviews"
                onClick={() => scrollTrack(-1)}
              >
                &larr;
              </button>
              <button
                type="button"
                className="testimonials__arrow-btn"
                aria-label="Scroll to next reviews"
                onClick={() => scrollTrack(1)}
              >
                &rarr;
              </button>
            </div>
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleOpenModal}
            >
              Share Your Experience
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="testimonials__track"
          role="region"
          aria-label="Student testimonials carousel"
        >
          {reviews.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-card__top">
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar" aria-hidden="true">
                    {item.initials}
                  </div>
                  <div>
                    <h3 className="testimonial-card__name">{item.name}</h3>
                    <span className="testimonial-card__status">{item.status}</span>
                  </div>
                </div>
                {item.isSample && (
                  <span className="testimonial-card__sample-badge">Sample</span>
                )}
              </div>

              <StarRating rating={item.rating} />

              <p className="testimonial-card__quote">&ldquo;{item.review}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-review-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
        >
          <div className="modal-dialog">
            <button
              type="button"
              className="modal-close"
              aria-label="Close feedback form"
              onClick={handleCloseModal}
            >
              &times;
            </button>

            <span className="section-eyebrow">Community Voice</span>
            <h3 id="share-review-title" className="testimonials__modal-title">
              Share Your Experience
            </h3>

            {submitSuccess ? (
              <div className="testimonials__success" role="status">
                <p>
                  Thank you for sharing your reflection. Your feedback has been added
                  to the community carousel.
                </p>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={handleCloseModal}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="testimonials__form" onSubmit={handleSubmitReview} noValidate>
                {formError && (
                  <div className="testimonials__error" role="alert">
                    {formError}
                  </div>
                )}

                <div className="testimonials__field">
                  <label htmlFor="review-name">Full Name *</label>
                  <input
                    id="review-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Meenakshi Iyer"
                    required
                  />
                </div>

                <div className="testimonials__row">
                  <div className="testimonials__field">
                    <label htmlFor="review-status">Student Status *</label>
                    <select
                      id="review-status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Current Student">Current Student</option>
                      <option value="Former Student">Former Student</option>
                    </select>
                  </div>

                  <div className="testimonials__field">
                    <label htmlFor="review-rating">Star Rating (Optional)</label>
                    <select
                      id="review-rating"
                      name="rating"
                      value={formData.rating}
                      onChange={handleChange}
                    >
                      <option value="5">5 Stars — Deeply Satisfied</option>
                      <option value="4">4 Stars — Very Good</option>
                      <option value="3">3 Stars — Good</option>
                      <option value="">No Rating</option>
                    </select>
                  </div>
                </div>

                <div className="testimonials__field">
                  <label htmlFor="review-text">Your Personal Experience *</label>
                  <textarea
                    id="review-text"
                    name="review"
                    rows="4"
                    value={formData.review}
                    onChange={handleChange}
                    placeholder="Share what brought you to the mat and how your practice has felt..."
                    required
                  />
                </div>

                <div className="testimonials__modal-actions">
                  <button
                    type="button"
                    className="btn btn--outline-dark btn--sm"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn--primary btn--sm"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Testimonials;
