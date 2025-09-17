import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: '📘',
      url: '#',
      color: 'footer-social-facebook'
    },
    {
      name: 'Instagram',
      icon: '📷',
      url: '#',
      color: 'footer-social-instagram'
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: '#',
      color: 'footer-social-linkedin'
    }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Courses Offered', href: '#courses' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Fees', href: '#fees' },
    { name: 'Contact Us', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Logo and Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="footer-logo"
          >
            <div className="footer-logo-container">
              <div className="footer-logo-icon">
                <span className="footer-logo-text">A</span>
              </div>
              <div className="footer-logo-text-container">
                <h3 className="footer-logo-title">Aim Excello</h3>
                <p className="footer-logo-subtitle">Academy</p>
              </div>
            </div>
            
            <p className="footer-tagline">
              Your aim. Our guidance. Infinite success.
            </p>
            
            <p className="footer-description">
              Empowering students to achieve their academic goals through 
              quality education and personalized guidance.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="footer-links"
          >
            <h4 className="footer-links-title">Quick Links</h4>
            <ul className="footer-links-list">
              {quickLinks.map((link, index) => (
                <li key={index} className="footer-links-item">
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(link.href)}
                    className="footer-links-link"
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="footer-contact"
          >
            <h4 className="footer-contact-title">Contact Info</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <span className="footer-contact-icon">📧</span>
                <a 
                  href="mailto:aimexcelloedu@gmail.com"
                  className="footer-contact-link"
                >
                  aimexcelloedu@gmail.com
                </a>
              </div>
              
              <div className="footer-contact-item">
                <span className="footer-contact-icon">📱</span>
                <a 
                  href="tel:+919876543210"
                  className="footer-contact-link"
                >
                  +91-9876543210
                </a>
              </div>
              
              <div className="footer-contact-item">
                <span className="footer-contact-icon">📍</span>
                <span className="footer-contact-text">
                  Aim Excello Academy, Education Hub, City Center
                </span>
              </div>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="footer-social"
          >
            <h4 className="footer-social-title">Follow Us</h4>
            <div className="footer-social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`footer-social-link ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            
            <div className="footer-hours">
              <h5 className="footer-hours-title">Office Hours</h5>
              <div className="footer-hours-list">
                <p className="footer-hours-item">Mon - Fri: 9:00 AM - 6:00 PM</p>
                <p className="footer-hours-item">Saturday: 9:00 AM - 4:00 PM</p>
                <p className="footer-hours-item">Sunday: Closed</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="footer-bottom"
        >
          <div className="footer-bottom-content">
            <div className="footer-bottom-left">
              <p className="footer-copyright">
                © 2025 Aim Excello Academy. All rights reserved.
              </p>
              <p className="footer-designed">
                Designed with ❤️ for student success
              </p>
            </div>
            
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">
                Privacy Policy
              </a>
              <a href="#" className="footer-bottom-link">
                Terms of Service
              </a>
              <a href="#" className="footer-bottom-link">
                Refund Policy
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="footer-back-to-top"
      >
        <span className="footer-back-to-top-icon">↑</span>
      </motion.button>

      <style jsx>{`
        .footer {
          background: var(--gray-900);
          color: white;
        }

        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
          padding-top: 4rem;
          padding-bottom: 4rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .footer-logo {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-logo-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .footer-logo-icon {
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .footer-logo-text {
          color: white;
          font-weight: bold;
          font-size: 1.25rem;
        }

        .footer-logo-title {
          font-size: 1.25rem;
          font-weight: bold;
        }

        .footer-logo-subtitle {
          font-size: 0.875rem;
          color: var(--gray-400);
        }

        .footer-tagline {
          color: var(--gray-300);
          line-height: 1.6;
        }

        .footer-description {
          color: var(--gray-400);
          font-size: 0.875rem;
        }

        .footer-links-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links-link {
          color: var(--gray-300);
          transition: color 0.2s ease;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-size: 1rem;
        }

        .footer-links-link:hover {
          color: white;
        }

        .footer-contact-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .footer-contact-icon {
          color: var(--primary-400);
          font-size: 1rem;
        }

        .footer-contact-link {
          color: var(--gray-300);
          transition: color 0.2s ease;
          text-decoration: none;
        }

        .footer-contact-link:hover {
          color: white;
        }

        .footer-contact-text {
          color: var(--gray-300);
        }

        .footer-social-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .footer-social-links {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .footer-social-link {
          width: 3rem;
          height: 3rem;
          background: var(--gray-800);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          transition: all 0.2s ease;
          text-decoration: none;
        }

        .footer-social-facebook:hover {
          color: #1877f2;
        }

        .footer-social-instagram:hover {
          color: #e4405f;
        }

        .footer-social-linkedin:hover {
          color: #0077b5;
        }

        .footer-hours-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--gray-400);
          margin-bottom: 0.75rem;
        }

        .footer-hours-list {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .footer-hours-item {
          font-size: 0.875rem;
          color: var(--gray-300);
        }

        .footer-bottom {
          border-top: 1px solid var(--gray-800);
          margin-top: 3rem;
          padding-top: 2rem;
        }

        .footer-bottom-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }

        @media (min-width: 768px) {
          .footer-bottom-content {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .footer-bottom-left {
          text-align: center;
        }

        @media (min-width: 768px) {
          .footer-bottom-left {
            text-align: left;
          }
        }

        .footer-copyright {
          color: var(--gray-400);
          font-size: 0.875rem;
        }

        .footer-designed {
          color: var(--gray-500);
          font-size: 0.75rem;
          margin-top: 0.25rem;
        }

        .footer-bottom-links {
          display: flex;
          gap: 1.5rem;
          font-size: 0.875rem;
        }

        .footer-bottom-link {
          color: var(--gray-400);
          transition: color 0.2s ease;
          text-decoration: none;
        }

        .footer-bottom-link:hover {
          color: white;
        }

        .footer-back-to-top {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
          border-radius: 50%;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          z-index: 50;
          border: none;
          cursor: pointer;
        }

        .footer-back-to-top:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .footer-back-to-top-icon {
          font-size: 1.25rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;