import React from 'react';
import { motion } from 'framer-motion';

const AdmissionBanner = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="admission-banner" className="admission-section">
      <div className="admission-container">
        <div className="admission-grid">
          {/* Classroom Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="admission-card"
          >
            <div className="admission-card-content">
              <div className="admission-card-icon">
                <span className="admission-card-emoji">🏫</span>
              </div>
              <h3 className="admission-card-title">Comprehensive Learning</h3>
              <p className="admission-card-description">
                Classes 9-12 | JEE | NEET | NDA | CUET | Olympiads
              </p>
              <div className="admission-subjects">
                {['Science', 'Math', 'Physics', 'Chemistry', 'Biology'].map((subject, index) => (
                  <span key={subject} className="admission-subject-tag">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Admission Banner */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="admission-main-card"
          >
            {/* Background Pattern */}
            <div className="admission-main-pattern">
              <div className="admission-pattern-circle admission-pattern-circle-1"></div>
              <div className="admission-pattern-circle admission-pattern-circle-2"></div>
            </div>

            <div className="admission-main-content">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="admission-main-header"
              >
                <span className="admission-main-emoji">🎯</span>
                <h2 className="admission-main-year">2025</h2>
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="admission-main-title"
              >
                ADMISSIONS OPEN
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="admission-main-subtitle"
              >
                Join Now for Just ₹400!
              </motion.p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="admission-main-button"
              >
                Apply Now
              </motion.button>
            </div>
          </motion.div>

          {/* Limited Offer Banner */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="admission-card"
          >
            <div className="admission-card-content">
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="admission-card-icon admission-card-icon-clock"
              >
                <span className="admission-card-emoji">⏰</span>
              </motion.div>
              
              <h3 className="admission-card-title">Limited Seats!</h3>
              <p className="admission-card-description">
                Available in Online & Offline Modes
              </p>
              
              <div className="admission-modes">
                <div className="admission-mode">
                  <span className="admission-mode-dot admission-mode-dot-green"></span>
                  <span className="admission-mode-text">Online Classes</span>
                </div>
                <div className="admission-mode">
                  <span className="admission-mode-dot admission-mode-dot-blue"></span>
                  <span className="admission-mode-text">Offline Classes</span>
                </div>
                <div className="admission-mode">
                  <span className="admission-mode-dot admission-mode-dot-purple"></span>
                  <span className="admission-mode-text">Hybrid Mode</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Arrow Separator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="admission-separator"
        >
          <div className="admission-separator-dots">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="admission-separator-dot"
              ></motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .admission-section {
          padding: 4rem 0;
          background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
        }

        .admission-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .admission-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 1024px) {
          .admission-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .admission-card {
          background: white;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          padding: 2rem;
          transition: box-shadow 0.3s ease;
        }

        .admission-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .admission-card-content {
          text-align: center;
        }

        .admission-card-icon {
          width: 6rem;
          height: 6rem;
          background: linear-gradient(135deg, var(--primary-400), var(--primary-600));
          border-radius: 50%;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .admission-card-icon-clock {
          background: linear-gradient(135deg, var(--secondary-400), var(--secondary-600));
        }

        .admission-card-emoji {
          font-size: 2rem;
        }

        .admission-card-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-800);
          margin-bottom: 1rem;
        }

        .admission-card-description {
          color: var(--gray-600);
          margin-bottom: 1.5rem;
        }

        .admission-subjects {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          justify-content: center;
        }

        .admission-subject-tag {
          padding: 0.25rem 0.75rem;
          background: var(--primary-100);
          color: var(--primary-700);
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .admission-main-card {
          background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          padding: 2rem;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .admission-main-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.1;
        }

        .admission-pattern-circle {
          position: absolute;
          background: white;
          border-radius: 50%;
        }

        .admission-pattern-circle-1 {
          top: 0;
          right: 0;
          width: 8rem;
          height: 8rem;
          transform: translate(4rem, -4rem);
        }

        .admission-pattern-circle-2 {
          bottom: 0;
          left: 0;
          width: 6rem;
          height: 6rem;
          transform: translate(-3rem, 3rem);
        }

        .admission-main-content {
          position: relative;
          z-index: 10;
          text-align: center;
        }

        .admission-main-header {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .admission-main-emoji {
          font-size: 2.25rem;
        }

        .admission-main-year {
          font-size: 1.875rem;
          font-weight: bold;
        }

        .admission-main-title {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }

        .admission-main-subtitle {
          font-size: 1.125rem;
          margin-bottom: 1.5rem;
        }

        .admission-main-button {
          padding: 0.75rem 2rem;
          background: white;
          color: var(--primary-600);
          font-weight: bold;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .admission-main-button:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .admission-modes {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .admission-mode {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .admission-mode-dot {
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
        }

        .admission-mode-dot-green {
          background: #10b981;
        }

        .admission-mode-dot-blue {
          background: #3b82f6;
        }

        .admission-mode-dot-purple {
          background: #8b5cf6;
        }

        .admission-mode-text {
          font-size: 0.875rem;
          color: var(--gray-600);
        }

        .admission-separator {
          display: flex;
          justify-content: center;
          margin-top: 3rem;
        }

        .admission-separator-dots {
          display: flex;
          gap: 0.5rem;
        }

        .admission-separator-dot {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--primary-400);
          border-radius: 50%;
        }
      `}</style>
    </section>
  );
};

export default AdmissionBanner;