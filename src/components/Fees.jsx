import React from 'react';
import { motion } from 'framer-motion';

const Fees = () => {
  const feeItems = [
    {
      icon: '🎉',
      title: 'Admission in just ₹400',
      description: 'Affordable admission fee to start your academic journey',
      color: 'fees-card-yellow',
      bgColor: 'fees-bg-yellow'
    },
    {
      icon: '🎁',
      title: 'Free career counselling + study material',
      description: 'Comprehensive guidance and resources at no extra cost',
      color: 'fees-card-green',
      bgColor: 'fees-bg-green'
    },
    {
      icon: '📅',
      title: 'First-month trial classes included',
      description: 'Experience our teaching quality before committing',
      color: 'fees-card-blue',
      bgColor: 'fees-bg-blue'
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
    <section id="fees" className="fees-section">
      <div className="fees-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="fees-header"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="fees-header-icon"
          >
            <span className="fees-header-emoji">💰</span>
            <h2 className="fees-title">Fees:</h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="fees-subtitle"
          >
            Transparent and affordable pricing with exceptional value for money. 
            Quality education shouldn't break the bank.
          </motion.p>
        </motion.div>

        {/* Fee Items Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="fees-grid"
        >
          {feeItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className={`fees-card ${item.bgColor}`}
            >
              <div className="fees-card-content">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`fees-card-icon ${item.color}`}
                >
                  {item.icon}
                </motion.div>
                
                <h3 className="fees-card-title">
                  {item.title}
                </h3>
                
                <p className="fees-card-description">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Pricing Details */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="fees-pricing"
        >
          <div className="fees-pricing-grid">
            {/* Left Content */}
            <div className="fees-pricing-content">
              <h3 className="fees-pricing-title">
                Transparent Pricing Structure
              </h3>
              <p className="fees-pricing-description">
                Our fee structure is designed to make quality education accessible to all. 
                We believe in providing maximum value for your investment in your child's future.
              </p>
              
              <div className="fees-pricing-items">
                <div className="fees-pricing-item">
                  <span className="fees-pricing-item-label">Admission Fee</span>
                  <span className="fees-pricing-item-value">₹400</span>
                </div>
                
                <div className="fees-pricing-item">
                  <span className="fees-pricing-item-label">Monthly Tuition</span>
                  <span className="fees-pricing-item-value">₹2,500</span>
                </div>
                
                <div className="fees-pricing-item">
                  <span className="fees-pricing-item-label">Study Material</span>
                  <span className="fees-pricing-item-value fees-pricing-item-free">FREE</span>
                </div>
                
                <div className="fees-pricing-item">
                  <span className="fees-pricing-item-label">Career Counselling</span>
                  <span className="fees-pricing-item-value fees-pricing-item-free">FREE</span>
                </div>
              </div>
            </div>

            {/* Right Content - Benefits */}
            <div className="fees-pricing-benefits">
              <h4 className="fees-pricing-benefits-title">
                What's Included in Your Fee
              </h4>
              
              <div className="fees-pricing-benefits-list">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                  className="fees-pricing-benefit"
                >
                  <span className="fees-pricing-benefit-check">✓</span>
                  <span className="fees-pricing-benefit-text">Regular Classes (Online/Offline)</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="fees-pricing-benefit"
                >
                  <span className="fees-pricing-benefit-check">✓</span>
                  <span className="fees-pricing-benefit-text">Doubt Clearing Sessions</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="fees-pricing-benefit"
                >
                  <span className="fees-pricing-benefit-check">✓</span>
                  <span className="fees-pricing-benefit-text">Mock Tests & Assessments</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="fees-pricing-benefit"
                >
                  <span className="fees-pricing-benefit-check">✓</span>
                  <span className="fees-pricing-benefit-text">Progress Reports</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="fees-pricing-benefit"
                >
                  <span className="fees-pricing-benefit-check">✓</span>
                  <span className="fees-pricing-benefit-text">Parent-Teacher Meetings</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="fees-cta"
        >
          <h3 className="fees-cta-title">
            Ready to Start Your Academic Journey?
          </h3>
          <p className="fees-cta-description">
            Join thousands of successful students who have achieved their goals with Aim Excello Academy
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
            className="fees-cta-button"
          >
            Enroll Now - ₹400 Only
          </motion.button>
        </motion.div>
      </div>

      <style jsx>{`
        .fees-section {
          padding: 5rem 0;
          background: white;
        }

        .fees-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .fees-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .fees-header-icon {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .fees-header-emoji {
          font-size: 2.25rem;
        }

        .fees-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: var(--gray-900);
        }

        @media (min-width: 768px) {
          .fees-title {
            font-size: 3rem;
          }
        }

        .fees-subtitle {
          font-size: 1.25rem;
          color: var(--gray-600);
          max-width: 48rem;
          margin: 0 auto;
        }

        .fees-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        @media (min-width: 768px) {
          .fees-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .fees-card {
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid var(--gray-100);
        }

        .fees-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .fees-bg-yellow {
          background: linear-gradient(135deg, #fef3c7, #fde68a);
        }

        .fees-bg-green {
          background: linear-gradient(135deg, #d1fae5, #a7f3d0);
        }

        .fees-bg-blue {
          background: linear-gradient(135deg, #dbeafe, #bfdbfe);
        }

        .fees-card-content {
          text-align: center;
        }

        .fees-card-icon {
          width: 5rem;
          height: 5rem;
          border-radius: 50%;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.875rem;
        }

        .fees-card-yellow {
          background: linear-gradient(135deg, #f59e0b, #d97706);
        }

        .fees-card-green {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .fees-card-blue {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }

        .fees-card-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1rem;
          line-height: 1.3;
        }

        .fees-card-description {
          color: var(--gray-600);
          line-height: 1.6;
        }

        .fees-pricing {
          background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
          border-radius: 1.5rem;
          padding: 3rem;
          margin-bottom: 4rem;
        }

        .fees-pricing-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .fees-pricing-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .fees-pricing-title {
          font-size: 1.875rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
        }

        .fees-pricing-description {
          font-size: 1.125rem;
          color: var(--gray-600);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .fees-pricing-items {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .fees-pricing-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem;
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .fees-pricing-item-label {
          color: var(--gray-700);
          font-weight: 500;
        }

        .fees-pricing-item-value {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary-600);
        }

        .fees-pricing-item-free {
          color: #10b981;
        }

        .fees-pricing-benefits-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
        }

        .fees-pricing-benefits-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .fees-pricing-benefit {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .fees-pricing-benefit-check {
          width: 2rem;
          height: 2rem;
          background: #10b981;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.875rem;
          font-weight: bold;
        }

        .fees-pricing-benefit-text {
          color: var(--gray-700);
        }

        .fees-cta {
          text-align: center;
        }

        .fees-cta-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .fees-cta-description {
          font-size: 1.125rem;
          color: var(--gray-600);
          margin-bottom: 2rem;
        }

        .fees-cta-button {
          padding: 1rem 2rem;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
          color: white;
          font-weight: bold;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.125rem;
        }

        .fees-cta-button:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </section>
  );
};

export default Fees;