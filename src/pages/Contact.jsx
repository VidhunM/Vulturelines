import React, { useState } from 'react';
import { Object } from '../components/Object';
import { motion } from 'framer-motion';
import './Body.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="sidebar hero--right">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          Get
        </motion.h1>
        <motion.h1
          className="hero__line"
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          In Touch
        </motion.h1>
      </div>

      <motion.div
        className="hero__panel contact__panel"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <form onSubmit={handleSubmit} className="contact__form">
          <div className="form__group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form__group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form__group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form__group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="contact__submit">
            Send Message
          </button>
        </form>
      </motion.div>

      {/* Contact Information Section */}
      <motion.div
        className="contact-info-section"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="contact-info-content">
          <div className="inquiry-section">
            <div className="inquiry-steps">
              <div className="step-item">
                <div className="step-circle">1</div>
                <div className="step-content">
                  <h3 className="step-question">Any Enquiry?</h3>
                  <p className="step-email">info@vulturelines.com</p>
                </div>
              </div>
              
              <div className="step-connector"></div>
              
              <div className="step-item">
                <div className="step-circle">2</div>
                <div className="step-content">
                  <h3 className="step-question">Get in Touch</h3>
                  <p className="step-email">We'll respond within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <Object />
    </div>
  );
};

export default Contact;



