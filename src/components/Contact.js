import React, { useState } from 'react';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

const subjects = [
  'General Enquiry',
  'Collaboration / Partnership',
  'Report an Issue',
  'Suggest a Resource',
  'Other',
];

const contactInfo = [
  { icon: '📧', label: 'Email',    value: 'hello@educonnect.org' },
  { icon: '🌐', label: 'Website',  value: 'www.educonnect.org' },
  { icon: '🐦', label: 'Twitter',  value: '@EduConnectSDG4' },
  { icon: '📍', label: 'Mission',  value: 'Global — SDG 4 for All' },
];

function Contact() {
  const [form, setForm]       = useState(initialForm);
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!form.subject)        e.subject = 'Please select a subject.';
    if (!form.message.trim()) e.message = 'Message cannot be empty.';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setSubmitted(true);
  };

  const handleReset = () => { setForm(initialForm); setErrors({}); setSubmitted(false); };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <h1>📞 Contact Us</h1>
        <p>Have a question, idea, or want to collaborate? We'd love to hear from you.</p>
      </section>

      <div className="page-body">
        <div className="contact-grid">
          {/* Info panel */}
          <aside className="contact-info-panel">
            <h2>Get in touch</h2>
            <p>EduConnect is a community initiative for SDG 4. Whether you're an educator, researcher, student, or advocate — reach out and let's build something meaningful together.</p>
            <div className="contact-info-list">
              {contactInfo.map((c) => (
                <div key={c.label} className="contact-info-row">
                  <span className="contact-icon">{c.icon}</span>
                  <div>
                    <strong>{c.label}</strong>
                    <span>{c.value}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="contact-sdg-badge">
              <span>🌍</span>
              <p>Supporting the UN Sustainable Development Goals — SDG 4: Quality Education</p>
            </div>
          </aside>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="success-state">
                <div className="success-icon">✅</div>
                <h2>Message sent!</h2>
                <p>Thank you, <strong>{form.name}</strong>! We've received your message and will get back to you at <strong>{form.email}</strong> within 2 business days.</p>
                <button className="btn btn-primary" onClick={handleReset}>Send another message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h2>Send a message</h2>

                <div className="form-row">
                  <div className={`form-group${errors.name ? ' has-error' : ''}`}>
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name" name="name" type="text"
                      placeholder="Your full name"
                      value={form.name} onChange={handleChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className={`form-group${errors.email ? ' has-error' : ''}`}>
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email" name="email" type="email"
                      placeholder="you@example.com"
                      value={form.email} onChange={handleChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className={`form-group${errors.subject ? ' has-error' : ''}`}>
                  <label htmlFor="subject">Subject *</label>
                  <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">— Select a subject —</option>
                    {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>

                <div className={`form-group${errors.message ? ' has-error' : ''}`}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message" name="message" rows={6}
                    placeholder="Write your message here (min. 20 characters)..."
                    value={form.message} onChange={handleChange}
                  />
                  <span className="char-count">{form.message.length} characters</span>
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;