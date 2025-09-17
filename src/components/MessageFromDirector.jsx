import React from 'react';
import { motion } from 'framer-motion';

const MessageFromDirector = () => {
  return (
    <section id="message-from-director" className="message-from-director">
      <div className="message-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="message-content"
        >
          <div className="message-header">
            <h2 className="message-title">From the Director</h2>
            <div className="message-divider"></div>
          </div>

          <div className="message-body">
            <div className="director-intro">
              <p className="greeting">
                Dear Students, Parents and Well-wishers,
              </p>
              <p className="director-intro-text">
                I <strong>Jyoti Yadav</strong>, Director of <strong>AIM EXCELLO EDUCATION SERVICE PRIVATE LIMITED</strong>, extend a warm welcome to all of you. Taking a new step in the field of education, I have started this Institution that we can provide our students not only academic success but also prepare them to move ahead in life with confidence and morals.
              </p>
            </div>

            <div className="message-section">
              <h3 className="section-title">Why did we start this centre?</h3>
              <p className="section-text">
                I believe that education should not be limited to bookish knowledge only. In today's competitive era, students need such education which not only makes them successful in the examinations but also enhances their personality and prepares them for the future challenges. My aim in starting this centre is to provide a platform where every student can realize and achieve his full potential.
              </p>
            </div>

            <div className="message-section">
              <h3 className="section-title">Our Objective</h3>
              <p className="section-text">
                Our main aim is to provide quality education, personal guidance and motivation to the students. We want our students to not only excel in their examinations but also contribute to the society as a responsible and self-reliant individual. Our aim is that every student leaves here with not just knowledge but also the confidence and inspiration to pursue their dreams.
              </p>
            </div>

            <div className="message-section">
              <h3 className="section-title">What makes us different?</h3>
              <div className="rotating-cards-container">
                <div className="rotating-card">
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-icon">🎯</div>
                      <h4 className="card-title">Personalized learning</h4>
                    </div>
                    <div className="card-back">
                      <p className="card-description">We understand the needs of each student and adopt a customized teaching methodology for them.</p>
                    </div>
                  </div>
                </div>
                <div className="rotating-card">
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-icon">👨‍🏫</div>
                      <h4 className="card-title">Experienced teachers</h4>
                    </div>
                    <div className="card-back">
                      <p className="card-description">We have a dedicated team of subject experts who teach students in a simple and effective way.</p>
                    </div>
                  </div>
                </div>
                <div className="rotating-card">
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-icon">💻</div>
                      <h4 className="card-title">Modern resources</h4>
                    </div>
                    <div className="card-back">
                      <p className="card-description">Using the latest technology and teaching materials, we ensure that students get the best resources.</p>
                    </div>
                  </div>
                </div>
                <div className="rotating-card">
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-icon">🌟</div>
                      <h4 className="card-title">Moral and inspirational education</h4>
                    </div>
                    <div className="card-back">
                      <p className="card-description">We promote not just academic knowledge but also moral values ​​and leadership skills.</p>
                    </div>
                  </div>
                </div>
                <div className="rotating-card">
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-icon">📈</div>
                      <h4 className="card-title">Continuous guidance</h4>
                    </div>
                    <div className="card-back">
                      <p className="card-description">We keep a close eye on the student's growth through regular counseling, test series and parent-teacher interactions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="message-conclusion">
              <p className="conclusion-text">
                <strong>AIM EXCELLO ACADEMY</strong> is not just a coaching center but a family where every student's dream is our dream. We promise you that we will take your trust and hard work to new heights of success.
              </p>
              <p className="conclusion-text">
                Let's go on this journey together and achieve our goals.
              </p>
              <p className="conclusion-text">
                Thanks and best wishes,
              </p>
              <div className="signature">
                <p className="signature-name"><strong>JYOTI YADAV</strong></p>
                <p className="signature-title">Director, AIM EXCELLO EDUCATION SERVICE PRIVATE LIMITED</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .message-from-director {
          padding: 5rem 0;
          background: linear-gradient(135deg, var(--primary-50) 0%, var(--secondary-50) 100%);
          position: relative;
          overflow: hidden;
        }

        .message-from-director::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="%23ffffff" opacity="0.1"/><circle cx="10" cy="60" r="0.5" fill="%23ffffff" opacity="0.1"/><circle cx="90" cy="40" r="0.5" fill="%23ffffff" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
          pointer-events: none;
        }

        .message-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          position: relative;
          z-index: 1;
        }

        .message-content {
          background: white;
          border-radius: 1rem;
          padding: 3rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border: 1px solid var(--gray-200);
        }

        .message-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .message-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary-700);
          margin-bottom: 1rem;
          font-family: 'Poppins', sans-serif;
        }

        .message-divider {
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-500), var(--secondary-500));
          margin: 0 auto;
          border-radius: 2px;
        }

        .message-body {
          max-width: 900px;
          margin: 0 auto;
        }

        .director-intro {
          margin-bottom: 2.5rem;
        }

        .greeting {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--primary-600);
          margin-bottom: 1rem;
          text-align: center;
        }

        .director-intro-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--gray-700);
          text-align: justify;
        }

        .message-section {
          margin-bottom: 2.5rem;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--primary-700);
          margin-bottom: 1rem;
          font-family: 'Poppins', sans-serif;
        }

        .section-text {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--gray-600);
          text-align: justify;
        }

        .rotating-cards-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
          perspective: 1000px;
        }

        .rotating-card {
          height: 200px;
          width: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.6s ease;
        }

        .rotating-card:hover .card-inner {
          transform: rotateY(180deg);
        }

        .card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.6s ease;
          transform-style: preserve-3d;
        }

        .card-front,
        .card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 1rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 1.5rem;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .card-front {
          background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
          border: 2px solid var(--primary-200);
          color: var(--primary-700);
        }

        .card-back {
          background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
          color: white;
          transform: rotateY(180deg);
        }

        .card-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          animation: float 3s ease-in-out infinite;
        }

        .card-title {
          font-size: 1.2rem;
          font-weight: 600;
          margin: 0;
          text-align: center;
          line-height: 1.3;
        }

        .card-description {
          font-size: 1rem;
          line-height: 1.6;
          margin: 0;
          text-align: center;
          opacity: 0.95;
        }

        /* Individual card animations */
        .rotating-card:nth-child(1) .card-icon {
          animation-delay: 0s;
        }

        .rotating-card:nth-child(2) .card-icon {
          animation-delay: 0.2s;
        }

        .rotating-card:nth-child(3) .card-icon {
          animation-delay: 0.4s;
        }

        .rotating-card:nth-child(4) .card-icon {
          animation-delay: 0.6s;
        }

        .rotating-card:nth-child(5) .card-icon {
          animation-delay: 0.8s;
        }

        .message-conclusion {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 2px solid var(--gray-200);
        }

        .conclusion-text {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--gray-600);
          margin-bottom: 1rem;
          text-align: justify;
        }

        .signature {
          margin-top: 2rem;
          text-align: right;
        }

        .signature-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary-700);
          margin-bottom: 0.25rem;
        }

        .signature-title {
          font-size: 1rem;
          color: var(--gray-600);
          font-style: italic;
        }

        @media (max-width: 768px) {
          .message-from-director {
            padding: 3rem 0;
          }

          .message-content {
            padding: 2rem;
            margin: 0 0.5rem;
          }

          .message-title {
            font-size: 2rem;
          }

          .rotating-cards-container {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .rotating-card {
            height: 180px;
          }

          .card-front,
          .card-back {
            padding: 1rem;
          }

          .card-icon {
            font-size: 2.5rem;
            margin-bottom: 0.75rem;
          }

          .card-title {
            font-size: 1.1rem;
          }

          .card-description {
            font-size: 0.9rem;
          }

          .signature {
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default MessageFromDirector;
