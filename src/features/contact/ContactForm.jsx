import { useState } from 'react';
import { sendContactMessage } from '../../services/api';
import './ContactForm.css';

/**
 * ContactForm — Controlled form for submitting contact messages.
 *
 * Features:
 *  • Client-side validation (non-empty fields, basic email format)
 *  • Loading state while the request is in flight
 *  • Success / Error feedback after submission
 */
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');

  // ── Validation ─────────────────────────────────
  function validate() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ── Handlers ───────────────────────────────────
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-level error on input
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    setStatus('loading');
    setFeedback('');

    try {
      // Keys must match the Java entity field names exactly:
      // senderName, senderEmail, messageBody (not name/email/message)
      await sendContactMessage({
        senderName: formData.name.trim(),
        senderEmail: formData.email.trim(),
        messageBody: formData.message.trim(),
      });

      setStatus('success');
      setFeedback('Your message has been sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Something went wrong. Please try again later.');
    }
  }

  const isLoading = status === 'loading';

  return (
    <section className="contact-section" aria-label="Contact">
      <h2 className="contact-section__heading">Get in Touch</h2>
      <p className="contact-section__subtext">
        Have a question or want to work together? Drop me a message.
      </p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div className={`contact-form__group ${errors.name ? 'contact-form__group--error' : ''}`}>
          <label htmlFor="contact-name" className="contact-form__label">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            className="contact-form__input"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && <span id="contact-name-error" className="contact-form__error" role="alert">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className={`contact-form__group ${errors.email ? 'contact-form__group--error' : ''}`}>
          <label htmlFor="contact-email" className="contact-form__label">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className="contact-form__input"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && <span id="contact-email-error" className="contact-form__error" role="alert">{errors.email}</span>}
        </div>

        {/* Message */}
        <div
          className={`contact-form__group ${errors.message ? 'contact-form__group--error' : ''}`}
        >
          <label htmlFor="contact-message" className="contact-form__label">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            required
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="contact-form__input contact-form__textarea"
            placeholder="Write your message here…"
            value={formData.message}
            onChange={handleChange}
            disabled={isLoading}
          />
          {errors.message && <span id="contact-message-error" className="contact-form__error" role="alert">{errors.message}</span>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="contact-form__submit"
          disabled={isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <span className="contact-form__spinner" aria-hidden="true" />
              Sending…
            </>
          ) : (
            'Send Message'
          )}
        </button>

        {/* Feedback banner */}
        {feedback && (
          <div
            className={`contact-form__feedback contact-form__feedback--${status}`}
            role="alert"
          >
            {feedback}
          </div>
        )}
      </form>
    </section>
  );
}

export default ContactForm;
