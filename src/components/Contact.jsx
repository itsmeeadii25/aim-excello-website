import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    grade: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      grade: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'aimexcelloedu@gmail.com',
      link: 'mailto:aimexcelloedu@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91-9876543210',
      link: 'tel:+919876543210'
    },
    {
      icon: '📍',
      title: 'Address',
      value: 'Aim Excello Academy, Education Hub, City Center',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="contact-header"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="contact-header-icon"
          >
            <span className="contact-header-emoji">📞</span>
            <h2 className="contact-title">Contact Us</h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="contact-subtitle"
          >
            Ready to start your academic journey? Get in touch with us today 
            and take the first step towards your success.
          </motion.p>
        </motion.div>

        <div className="contact-grid">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <div className="contact-info-content">
              <h3 className="contact-info-title">
                Get in Touch
              </h3>
              <p className="contact-info-description">
                We're here to help you succeed. Reach out to us through any of 
                the following channels and we'll get back to you promptly.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="contact-card"
                >
                  <div className="contact-card-icon">
                    {info.icon}
                  </div>
                  <div className="contact-card-content">
                    <h4 className="contact-card-title">{info.title}</h4>
                    <p className="contact-card-value">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="contact-hours"
            >
              <h4 className="contact-hours-title">Office Hours</h4>
              <div className="contact-hours-list">
                <p className="contact-hours-item">
                  <span className="contact-hours-label">Monday - Friday:</span> 9:00 AM - 6:00 PM
                </p>
                <p className="contact-hours-item">
                  <span className="contact-hours-label">Saturday:</span> 9:00 AM - 4:00 PM
                </p>
                <p className="contact-hours-item">
                  <span className="contact-hours-label">Sunday:</span> Closed
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="contact-form-container"
          >
            <h3 className="contact-form-title">
              Send us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-grid">
                <div className="contact-form-group">
                  <label htmlFor="name" className="contact-form-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="contact-form-input"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="contact-form-group">
                  <label htmlFor="email" className="contact-form-label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="contact-form-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="contact-form-grid">
                <div className="contact-form-group">
                  <label htmlFor="phone" className="contact-form-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="contact-form-input"
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div className="contact-form-group">
                  <label htmlFor="grade" className="contact-form-label">
                    Grade/Class
                  </label>
                  <select
                    id="grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    className="contact-form-input"
                  >
                    <option value="">Select Grade</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                    <option value="jee">JEE Preparation</option>
                    <option value="neet">NEET Preparation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-form-group">
                <label htmlFor="message" className="contact-form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="contact-form-input contact-form-textarea"
                  placeholder="Tell us about your requirements or any questions you have..."
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="contact-form-button"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Quick Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="contact-cta"
        >
          <h3 className="contact-cta-title">Ready to Get Started?</h3>
          <p className="contact-cta-description">
            Don't wait! Limited seats available for the 2025 academic year.
          </p>
          
          <div className="contact-cta-buttons">
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="contact-cta-button contact-cta-button-primary"
            >
              Call Now: +91-9876543210
            </motion.a>
            
            <motion.a
              href="mailto:aimexcelloedu@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="contact-cta-button contact-cta-button-secondary"
            >
              Email Us
            </motion.a>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .contact-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, var(--gray-50), white);
        }

        .contact-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .contact-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .contact-header-icon {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .contact-header-emoji {
          font-size: 2.25rem;
        }

        .contact-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: var(--gray-900);
        }

        @media (min-width: 768px) {
          .contact-title {
            font-size: 3rem;
          }
        }

        .contact-subtitle {
          font-size: 1.25rem;
          color: var(--gray-600);
          max-width: 48rem;
          margin: 0 auto;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }

        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .contact-info-content {
          margin-bottom: 1rem;
        }

        .contact-info-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
        }

        .contact-info-description {
          font-size: 1.125rem;
          color: var(--gray-600);
          line-height: 1.6;
        }

        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: white;
          border-radius: 0.75rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid var(--gray-100);
          text-decoration: none;
          color: inherit;
        }

        .contact-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .contact-card-icon {
          width: 4rem;
          height: 4rem;
          background: linear-gradient(135deg, var(--primary-400), var(--primary-600));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .contact-card-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 0.25rem;
        }

        .contact-card-value {
          color: var(--gray-600);
        }

        .contact-hours {
          background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
          border-radius: 0.75rem;
          padding: 1.5rem;
        }

        .contact-hours-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .contact-hours-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .contact-hours-item {
          color: var(--gray-600);
        }

        .contact-hours-label {
          font-weight: 600;
        }

        .contact-form-container {
          background: white;
          border-radius: 1rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          padding: 2rem;
        }

        .contact-form-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .contact-form-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .contact-form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .contact-form-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--gray-700);
        }

        .contact-form-input {
          padding: 0.75rem 1rem;
          border: 1px solid var(--gray-300);
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: all 0.2s ease;
          background: white;
        }

        .contact-form-input:focus {
          outline: none;
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
        }

        .contact-form-textarea {
          resize: vertical;
          min-height: 6rem;
        }

        .contact-form-button {
          padding: 1rem 2rem;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
          color: white;
          font-weight: bold;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .contact-form-button:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .contact-cta {
          margin-top: 4rem;
          text-align: center;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
          border-radius: 1rem;
          padding: 3rem;
          color: white;
        }

        .contact-cta-title {
          font-size: 1.875rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }

        .contact-cta-description {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .contact-cta-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          justify-content: center;
        }

        @media (min-width: 640px) {
          .contact-cta-buttons {
            flex-direction: row;
          }
        }

        .contact-cta-button {
          padding: 1rem 2rem;
          font-weight: bold;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .contact-cta-button-primary {
          background: white;
          color: var(--primary-600);
        }

        .contact-cta-button-primary:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .contact-cta-button-secondary {
          border: 2px solid white;
          color: white;
          background: transparent;
        }

        .contact-cta-button-secondary:hover {
          background: white;
          color: var(--primary-600);
        }
      `}</style>
    </section>
  );
};

export default Contact;