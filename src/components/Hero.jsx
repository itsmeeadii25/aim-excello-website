import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const tagline = "Your aim. Our guidance. Infinite success.";
  const instituteName = "AIM EXCELLO ACADEMY";

  useEffect(() => {
    if (currentIndex < tagline.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + tagline[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, tagline]);

  const scrollToAdmission = () => {
    const element = document.querySelector('#admission-banner');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Gradient */}
      <div className="hero-background"></div>
      
      {/* Background Pattern */}
      <div className="hero-pattern">
        <div className="hero-pattern-circle hero-pattern-circle-1"></div>
        <div className="hero-pattern-circle hero-pattern-circle-2"></div>
        <div className="hero-pattern-circle hero-pattern-circle-3"></div>
      </div>

      <div className="hero-container">
        <div className="hero-grid">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            {/* Tagline with Typewriter Effect */}
            <div className="hero-text-container">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="hero-tagline"
              >
                {currentText}
                <span className="hero-cursor">|</span>
              </motion.h2>
              
              {/* Institute Name */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="hero-title"
              >
                {instituteName}
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="hero-description"
            >
              Empowering students from Classes 9-12 with comprehensive education, 
              competitive exam preparation, and personalized guidance for academic excellence.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.6 }}
              className="hero-buttons"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToAdmission}
                className="hero-button-primary"
              >
                Apply Now - ₹400 Only
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' })}
                className="hero-button-secondary"
              >
                Explore Courses
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              className="hero-stats"
            >
              <div className="hero-stat">
                <div className="hero-stat-number">500+</div>
                <div className="hero-stat-label">Students</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">95%</div>
                <div className="hero-stat-label">Success Rate</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">5+</div>
                <div className="hero-stat-label">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Student Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hero-image-container"
          >
            {/* Student Image Placeholder */}
            <div className="hero-image-wrapper">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="hero-image"
              >
                {/* Advertisement Image */}
                <div className="hero-advertisement-image">
                  <img 
                    src="/student-image.png" 
                    alt="Aim Excello Academy Student"
                    className="hero-ad-image"
                    onError={(e) => {
                      // Fallback to illustration if image doesn't load
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'block';
                    }}
                  />
                  {/* Fallback illustration */}
                  <div className="hero-image-content" style={{display: 'none'}}>
                    <div className="hero-image-icon">
                      <span className="hero-image-emoji">🎓</span>
                    </div>
                    <h3 className="hero-image-title">Student Success</h3>
                    <p className="hero-image-subtitle">Achieving Excellence</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Paper Plane */}
              <motion.div
                animate={{
                  x: [0, 50, 0],
                  y: [0, -20, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="hero-plane"
              >
                <div className="hero-plane-shape">
                  <div className="hero-plane-gradient"></div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="hero-float hero-float-1"
              ></motion.div>
              
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="hero-float hero-float-2"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="hero-scroll-indicator"
      >
        <div className="hero-scroll-bar">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="hero-scroll-dot"
          ></motion.div>
        </div>
      </motion.div>

      <style jsx>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #fefce8 100%);
        }

        .hero-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.1;
        }

        .hero-pattern-circle {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
        }

        .hero-pattern-circle-1 {
          top: 5rem;
          right: 5rem;
          width: 16rem;
          height: 16rem;
          background: var(--primary-200);
        }

        .hero-pattern-circle-2 {
          bottom: 5rem;
          left: 5rem;
          width: 20rem;
          height: 20rem;
          background: var(--secondary-200);
        }

        .hero-pattern-circle-3 {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 24rem;
          height: 24rem;
          background: var(--accent-200);
        }

        .hero-container {
          position: relative;
          z-index: 10;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
          padding-top: 5rem;
          padding-bottom: 5rem;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .hero-text-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .hero-tagline {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary-600);
          line-height: 1.2;
        }

        @media (min-width: 768px) {
          .hero-tagline {
            font-size: 1.875rem;
          }
        }

        @media (min-width: 1024px) {
          .hero-tagline {
            font-size: 2.25rem;
          }
        }

        .hero-cursor {
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .hero-title {
          font-size: 2.25rem;
          font-weight: 900;
          color: var(--gray-900);
          line-height: 1.2;
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
        }

        @media (min-width: 1024px) {
          .hero-title {
            font-size: 3.75rem;
          }
        }

        .hero-description {
          font-size: 1.125rem;
          color: var(--gray-600);
          line-height: 1.6;
        }

        @media (min-width: 768px) {
          .hero-description {
            font-size: 1.25rem;
          }
        }

        .hero-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .hero-buttons {
            flex-direction: row;
          }
        }

        .hero-button-primary {
          padding: 1rem 2rem;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
          color: white;
          font-weight: 600;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .hero-button-primary:hover {
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }

        .hero-button-secondary {
          padding: 1rem 2rem;
          border: 2px solid var(--primary-500);
          color: var(--primary-600);
          font-weight: 600;
          border-radius: 0.5rem;
          background: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .hero-button-secondary:hover {
          background: var(--primary-50);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          padding-top: 2rem;
        }

        .hero-stat {
          text-align: center;
        }

        .hero-stat-number {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary-600);
        }

        .hero-stat-label {
          font-size: 0.875rem;
          color: var(--gray-600);
        }

        .hero-image-container {
          position: relative;
        }

        .hero-image-wrapper {
          position: relative;
        }

        .hero-image {
          width: 100%;
          height: 24rem;
          background: linear-gradient(135deg, var(--primary-100), var(--primary-200));
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .hero-advertisement-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-ad-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .hero-image-content {
          text-align: center;
        }

        .hero-image-icon {
          width: 8rem;
          height: 8rem;
          background: linear-gradient(135deg, var(--primary-400), var(--primary-600));
          border-radius: 50%;
          margin: 0 auto 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-image-emoji {
          color: white;
          font-size: 2.25rem;
        }

        .hero-image-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--gray-700);
          margin-bottom: 0.5rem;
        }

        .hero-image-subtitle {
          color: var(--gray-600);
        }

        .hero-plane {
          position: absolute;
          top: 2.5rem;
          right: 2.5rem;
          width: 2rem;
          height: 2rem;
        }

        .hero-plane-shape {
          width: 100%;
          height: 100%;
          background: var(--secondary-400);
          transform: rotate(45deg);
          border-radius: 0.125rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .hero-plane-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--secondary-300), var(--secondary-500));
          border-radius: 0.125rem;
        }

        .hero-float {
          position: absolute;
          border-radius: 50%;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .hero-float-1 {
          top: 5rem;
          left: 2.5rem;
          width: 1.5rem;
          height: 1.5rem;
          background: var(--accent-400);
        }

        .hero-float-2 {
          bottom: 5rem;
          right: 5rem;
          width: 1rem;
          height: 1rem;
          background: var(--secondary-400);
        }

        .hero-scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
        }

        .hero-scroll-bar {
          width: 1.5rem;
          height: 2.5rem;
          border: 2px solid var(--gray-400);
          border-radius: 1rem;
          display: flex;
          justify-content: center;
          padding-top: 0.5rem;
        }

        .hero-scroll-dot {
          width: 0.25rem;
          height: 0.75rem;
          background: var(--gray-400);
          border-radius: 0.125rem;
        }
      `}</style>
    </section>
  );
};

export default Hero;