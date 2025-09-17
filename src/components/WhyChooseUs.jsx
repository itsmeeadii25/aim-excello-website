import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
  const features = [
    {
      icon: '📚',
      title: 'Classes for Grades 9 to 12 – All Subjects Covered',
      description: 'Comprehensive curriculum covering all subjects with expert faculty guidance.'
    },
    {
      icon: '🎯',
      title: 'Integrated Competitive Exam Preparation',
      description: 'Specialized coaching for JEE, NEET, NDA, CUET, and Olympiad preparation.'
    },
    {
      icon: '👥',
      title: 'Individual Attention | Regular Tests | Doubt-Clearing Sessions',
      description: 'Personalized learning with regular assessments and dedicated doubt-clearing sessions.'
    },
    {
      icon: '💰',
      title: 'Quality Teaching at Affordable Fees',
      description: 'Premium education accessible to all with our affordable fee structure.'
    },
    {
      icon: '🌟',
      title: 'Supportive & Friendly Learning Environment for Better Outcomes',
      description: 'Creating a positive atmosphere that fosters learning and academic success.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="why-choose-us" className="why-choose-section">
      <div className="why-choose-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="why-choose-header"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="why-choose-header-icon"
          >
            <span className="why-choose-header-emoji">✅</span>
            <h2 className="why-choose-title">Why Choose Aim Excello?</h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="why-choose-subtitle"
          >
            We are committed to providing exceptional education that empowers students 
            to achieve their academic goals and excel in competitive examinations.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="why-choose-grid"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="why-choose-card"
            >
              <div className="why-choose-card-content">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="why-choose-card-icon"
                >
                  {feature.icon}
                </motion.div>
                
                <h3 className="why-choose-card-title">
                  {feature.title}
                </h3>
                
                <p className="why-choose-card-description">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="why-choose-benefits"
        >
          <div className="why-choose-benefits-header">
            <h3 className="why-choose-benefits-title">
              Early Joiners Get Special Benefits
            </h3>
            <p className="why-choose-benefits-subtitle">
              Join early and unlock exclusive advantages for your academic journey
            </p>
          </div>

          <div className="why-choose-benefits-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="why-choose-benefit"
            >
              <div className="why-choose-benefit-icon why-choose-benefit-icon-green">
                <span className="why-choose-benefit-emoji">📖</span>
              </div>
              <h4 className="why-choose-benefit-title">Free Material</h4>
              <p className="why-choose-benefit-description">Comprehensive study materials and resources at no extra cost</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="why-choose-benefit"
            >
              <div className="why-choose-benefit-icon why-choose-benefit-icon-blue">
                <span className="why-choose-benefit-emoji">💬</span>
              </div>
              <h4 className="why-choose-benefit-title">Doubt-Clearing Sessions</h4>
              <p className="why-choose-benefit-description">Regular dedicated sessions to clear all your academic doubts</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="why-choose-benefit"
            >
              <div className="why-choose-benefit-icon why-choose-benefit-icon-purple">
                <span className="why-choose-benefit-emoji">👨‍🏫</span>
              </div>
              <h4 className="why-choose-benefit-title">Personal Guidance</h4>
              <p className="why-choose-benefit-description">One-on-one mentorship by expert faculty members</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .why-choose-section {
          padding: 5rem 0;
          background: white;
        }

        .why-choose-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .why-choose-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .why-choose-header-icon {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .why-choose-header-emoji {
          font-size: 2.25rem;
        }

        .why-choose-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: var(--gray-900);
        }

        @media (min-width: 768px) {
          .why-choose-title {
            font-size: 3rem;
          }
        }

        .why-choose-subtitle {
          font-size: 1.25rem;
          color: var(--gray-600);
          max-width: 48rem;
          margin: 0 auto;
        }

        .why-choose-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .why-choose-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .why-choose-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .why-choose-card {
          background: linear-gradient(135deg, var(--gray-50), white);
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid var(--gray-100);
        }

        .why-choose-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .why-choose-card-content {
          text-align: center;
        }

        .why-choose-card-icon {
          width: 4rem;
          height: 4rem;
          background: linear-gradient(135deg, var(--primary-400), var(--primary-600));
          border-radius: 50%;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .why-choose-card-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1rem;
          line-height: 1.3;
        }

        .why-choose-card-description {
          color: var(--gray-600);
          line-height: 1.6;
        }

        .why-choose-benefits {
          margin-top: 5rem;
          background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
          border-radius: 1.5rem;
          padding: 3rem;
        }

        .why-choose-benefits-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .why-choose-benefits-title {
          font-size: 1.875rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .why-choose-benefits-subtitle {
          font-size: 1.125rem;
          color: var(--gray-600);
        }

        .why-choose-benefits-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .why-choose-benefits-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .why-choose-benefit {
          text-align: center;
        }

        .why-choose-benefit-icon {
          width: 5rem;
          height: 5rem;
          border-radius: 50%;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .why-choose-benefit-icon-green {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .why-choose-benefit-icon-blue {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }

        .why-choose-benefit-icon-purple {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }

        .why-choose-benefit-emoji {
          color: white;
          font-size: 1.5rem;
        }

        .why-choose-benefit-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 0.75rem;
        }

        .why-choose-benefit-description {
          color: var(--gray-600);
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;