import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="about-content"
        >
          <div className="about-header">
            <h2 className="about-title">About AIM EXCELLO Academy</h2>
            <div className="about-divider"></div>
            <p className="about-subtitle">
              Empowering students with quality education and holistic development
            </p>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-content"
              >
                <h3 className="text-title">Our Vision</h3>
                <p className="text-description">
                  To be a leading educational institution that nurtures young minds, 
                  fosters academic excellence, and prepares students to become confident, 
                  responsible, and successful individuals who contribute positively to society.
                </p>

                <h3 className="text-title">Our Mission</h3>
                <p className="text-description">
                  We are committed to providing comprehensive education that goes beyond 
                  textbooks, focusing on character building, critical thinking, and 
                  practical skills that prepare students for real-world challenges.
                </p>

                <h3 className="text-title">Our Values</h3>
                <ul className="values-list">
                  <li className="value-item">
                    <span className="value-icon">✓</span>
                    Excellence in education and character development
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✓</span>
                    Personalized attention and care for every student
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✓</span>
                    Innovation in teaching methods and learning approaches
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✓</span>
                    Integrity, honesty, and moral values
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✓</span>
                    Continuous improvement and adaptation
                  </li>
                </ul>
              </motion.div>
            </div>

            <div className="about-stats">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="stats-content"
              >
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-number">500+</div>
                    <div className="stat-label">Students Taught</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">95%</div>
                    <div className="stat-label">Success Rate</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">15+</div>
                    <div className="stat-label">Expert Teachers</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">5+</div>
                    <div className="stat-label">Years Experience</div>
                  </div>
                </div>

                <div className="achievements">
                  <h4 className="achievements-title">Key Achievements</h4>
                  <div className="achievement-list">
                    <div className="achievement-item">
                      <div className="achievement-icon">🏆</div>
                      <div className="achievement-text">
                        <strong>Top Rankers:</strong> Multiple students securing top positions in competitive exams
                      </div>
                    </div>
                    <div className="achievement-item">
                      <div className="achievement-icon">📚</div>
                      <div className="achievement-text">
                        <strong>Comprehensive Curriculum:</strong> Covering all major competitive examinations
                      </div>
                    </div>
                    <div className="achievement-item">
                      <div className="achievement-icon">👥</div>
                      <div className="achievement-text">
                        <strong>Student-Centric Approach:</strong> Individual attention and personalized guidance
                      </div>
                    </div>
                    <div className="achievement-item">
                      <div className="achievement-icon">🎯</div>
                      <div className="achievement-text">
                        <strong>Modern Teaching:</strong> Latest technology and innovative teaching methods
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="about-footer"
          >
            <div className="commitment-box">
              <h3 className="commitment-title">Our Commitment</h3>
              <p className="commitment-text">
                At AIM EXCELLO Academy, we believe that every student has the potential to excel. 
                Our commitment is to provide an environment where students can discover their strengths, 
                overcome their challenges, and achieve their dreams. We are not just preparing students 
                for exams, but for life.
              </p>
              <div className="commitment-features">
                <div className="commitment-feature">
                  <span className="feature-dot"></span>
                  <span>Quality Education</span>
                </div>
                <div className="commitment-feature">
                  <span className="feature-dot"></span>
                  <span>Personal Growth</span>
                </div>
                <div className="commitment-feature">
                  <span className="feature-dot"></span>
                  <span>Future Success</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .about-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, var(--gray-50) 0%, var(--primary-50) 100%);
          position: relative;
          overflow: hidden;
        }

        .about-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="%23e5e7eb" opacity="0.3"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
          pointer-events: none;
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          position: relative;
          z-index: 1;
        }

        .about-content {
          background: white;
          border-radius: 1rem;
          padding: 3rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border: 1px solid var(--gray-200);
        }

        .about-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .about-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary-700);
          margin-bottom: 1rem;
          font-family: 'Poppins', sans-serif;
        }

        .about-divider {
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-500), var(--secondary-500));
          margin: 0 auto 1rem;
          border-radius: 2px;
        }

        .about-subtitle {
          font-size: 1.2rem;
          color: var(--gray-600);
          font-weight: 500;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .text-content {
          padding-right: 1rem;
        }

        .text-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--primary-700);
          margin-bottom: 1rem;
          margin-top: 2rem;
          font-family: 'Poppins', sans-serif;
        }

        .text-title:first-child {
          margin-top: 0;
        }

        .text-description {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--gray-600);
          margin-bottom: 1.5rem;
          text-align: justify;
        }

        .values-list {
          list-style: none;
          padding: 0;
        }

        .value-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          font-size: 1rem;
          color: var(--gray-600);
        }

        .value-icon {
          color: var(--accent-500);
          font-weight: bold;
          font-size: 1.1rem;
        }

        .stats-content {
          padding-left: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
          border-radius: 0.75rem;
          border: 1px solid var(--primary-200);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-700);
          margin-bottom: 0.5rem;
          font-family: 'Poppins', sans-serif;
        }

        .stat-label {
          font-size: 0.9rem;
          color: var(--gray-600);
          font-weight: 500;
        }

        .achievements {
          background: var(--gray-50);
          padding: 1.5rem;
          border-radius: 0.75rem;
          border-left: 4px solid var(--accent-500);
        }

        .achievements-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--primary-700);
          margin-bottom: 1rem;
          font-family: 'Poppins', sans-serif;
        }

        .achievement-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .achievement-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .achievement-icon {
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .achievement-text {
          font-size: 0.95rem;
          line-height: 1.5;
          color: var(--gray-600);
        }

        .about-footer {
          margin-top: 2rem;
        }

        .commitment-box {
          background: linear-gradient(135deg, var(--primary-100), var(--secondary-100));
          padding: 2rem;
          border-radius: 0.75rem;
          border: 1px solid var(--primary-200);
          text-align: center;
        }

        .commitment-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--primary-700);
          margin-bottom: 1rem;
          font-family: 'Poppins', sans-serif;
        }

        .commitment-text {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--gray-600);
          margin-bottom: 1.5rem;
          text-align: justify;
        }

        .commitment-features {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .commitment-feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          color: var(--primary-700);
        }

        .feature-dot {
          width: 8px;
          height: 8px;
          background: var(--primary-500);
          border-radius: 50%;
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 3rem 0;
          }

          .about-content {
            padding: 2rem;
            margin: 0 0.5rem;
          }

          .about-title {
            font-size: 2rem;
          }

          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .text-content,
          .stats-content {
            padding: 0;
          }

          .stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
          }

          .stat-item {
            padding: 1rem;
          }

          .commitment-features {
            flex-direction: column;
            gap: 1rem;
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
