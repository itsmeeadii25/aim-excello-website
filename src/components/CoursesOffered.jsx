import React from 'react';
import { motion } from 'framer-motion';

const CoursesOffered = () => {
  const courseCategories = [
    {
      title: 'CLASSES 9-10',
      icon: '🎓',
      subjects: ['SCIENCE', 'MATHEMATICS', 'SOCIAL SCIENCE', 'ENGLISH'],
      addon: 'OLYMPIAD PREPARATION',
      color: 'courses-card-blue',
      bgColor: 'courses-bg-blue'
    },
    {
      title: 'CLASSES 11-12',
      icon: '📚',
      subjects: ['PHYSICS', 'CHEMISTRY', 'MATHEMATICS', 'BIOLOGY'],
      addon: null,
      color: 'courses-card-green',
      bgColor: 'courses-bg-green'
    },
    {
      title: 'ADD-ON COURSES',
      icon: '🎯',
      subjects: ['JEE', 'NEET', 'NDA', 'CUET'],
      addon: 'OLYMPIADS',
      color: 'courses-card-purple',
      bgColor: 'courses-bg-purple'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section id="courses" className="courses-section">
      <div className="courses-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="courses-header"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="courses-header-icon"
          >
            <span className="courses-header-emoji">📚</span>
            <h2 className="courses-title">Courses Offered:</h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="courses-subtitle"
          >
            Comprehensive academic programs designed to prepare students for success 
            in their academic journey and competitive examinations.
          </motion.p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="courses-grid"
        >
          {courseCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className={`courses-card ${category.bgColor}`}
            >
              {/* Category Header */}
              <div className="courses-card-header">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`courses-card-icon ${category.color}`}
                >
                  {category.icon}
                </motion.div>
                
                <h3 className="courses-card-title">
                  {category.title}
                </h3>
              </div>

              {/* Subjects List */}
              <div className="courses-subjects">
                {category.subjects.map((subject, subjectIndex) => (
                  <motion.div
                    key={subjectIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: subjectIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="courses-subject"
                  >
                    <div className="courses-subject-dot"></div>
                    <span className="courses-subject-text">{subject}</span>
                  </motion.div>
                ))}
              </div>

              {/* Add-on Course */}
              {category.addon && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="courses-addon"
                >
                  <div className="courses-addon-content">
                    <span className="courses-addon-star">⭐</span>
                    <span className="courses-addon-text">{category.addon}</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="courses-info"
        >
          <div className="courses-info-grid">
            {/* Left Content */}
            <div className="courses-info-content">
              <h3 className="courses-info-title">
                Comprehensive Learning Experience
              </h3>
              <p className="courses-info-description">
                Our courses are designed to provide students with a strong foundation 
                in core subjects while preparing them for competitive examinations. 
                We focus on conceptual understanding, problem-solving skills, and 
                exam strategies.
              </p>
              
              <div className="courses-info-features">
                <div className="courses-info-feature">
                  <span className="courses-info-check">✓</span>
                  <span className="courses-info-feature-text">Expert Faculty with Years of Experience</span>
                </div>
                <div className="courses-info-feature">
                  <span className="courses-info-check">✓</span>
                  <span className="courses-info-feature-text">Regular Mock Tests and Assessments</span>
                </div>
                <div className="courses-info-feature">
                  <span className="courses-info-check">✓</span>
                  <span className="courses-info-feature-text">Personalized Study Plans</span>
                </div>
                <div className="courses-info-feature">
                  <span className="courses-info-check">✓</span>
                  <span className="courses-info-feature-text">Flexible Learning Modes</span>
                </div>
              </div>
            </div>

            {/* Right Content - Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="courses-info-illustration"
            >
              <div className="courses-info-image">
                {/* Student Success Illustration */}
                <div className="courses-info-image-content">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="courses-info-image-icon"
                  >
                    <span className="courses-info-image-emoji">🎯</span>
                  </motion.div>
                  <h4 className="courses-info-image-title">Achieve Your Goals</h4>
                  <p className="courses-info-image-subtitle">Success is our commitment</p>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="courses-info-float courses-info-float-1"
                ></motion.div>
                
                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="courses-info-float courses-info-float-2"
                ></motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .courses-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, var(--gray-50), white);
        }

        .courses-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .courses-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .courses-header-icon {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .courses-header-emoji {
          font-size: 2.25rem;
        }

        .courses-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: var(--gray-900);
        }

        @media (min-width: 768px) {
          .courses-title {
            font-size: 3rem;
          }
        }

        .courses-subtitle {
          font-size: 1.25rem;
          color: var(--gray-600);
          max-width: 48rem;
          margin: 0 auto;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        @media (min-width: 1024px) {
          .courses-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .courses-card {
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid var(--gray-200);
        }

        .courses-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .courses-bg-blue {
          background: linear-gradient(135deg, #dbeafe, #bfdbfe);
        }

        .courses-bg-green {
          background: linear-gradient(135deg, #dcfce7, #bbf7d0);
        }

        .courses-bg-purple {
          background: linear-gradient(135deg, #e9d5ff, #ddd6fe);
        }

        .courses-card-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .courses-card-icon {
          width: 5rem;
          height: 5rem;
          border-radius: 50%;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.875rem;
          color: white;
        }

        .courses-card-blue {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }

        .courses-card-green {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .courses-card-purple {
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }

        .courses-card-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-900);
        }

        .courses-subjects {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .courses-subject {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .courses-subject-dot {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--primary-500);
          border-radius: 50%;
        }

        .courses-subject-text {
          color: var(--gray-700);
          font-weight: 500;
        }

        .courses-addon {
          background: white;
          border-radius: 0.5rem;
          padding: 1rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .courses-addon-content {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .courses-addon-star {
          color: #f59e0b;
          font-size: 1.25rem;
        }

        .courses-addon-text {
          font-weight: 600;
          color: var(--gray-800);
        }

        .courses-info {
          background: white;
          border-radius: 1.5rem;
          padding: 3rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .courses-info-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }

        @media (min-width: 768px) {
          .courses-info-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .courses-info-title {
          font-size: 1.875rem;
          font-weight: bold;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
        }

        .courses-info-description {
          font-size: 1.125rem;
          color: var(--gray-600);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .courses-info-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .courses-info-feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .courses-info-check {
          width: 1.5rem;
          height: 1.5rem;
          background: #10b981;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.875rem;
          font-weight: bold;
        }

        .courses-info-feature-text {
          color: var(--gray-700);
        }

        .courses-info-illustration {
          position: relative;
        }

        .courses-info-image {
          width: 100%;
          height: 20rem;
          background: linear-gradient(135deg, var(--primary-100), var(--primary-200));
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .courses-info-image-content {
          text-align: center;
        }

        .courses-info-image-icon {
          width: 6rem;
          height: 6rem;
          background: linear-gradient(135deg, var(--primary-400), var(--primary-600));
          border-radius: 50%;
          margin: 0 auto 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .courses-info-image-emoji {
          color: white;
          font-size: 1.875rem;
        }

        .courses-info-image-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--gray-700);
          margin-bottom: 0.5rem;
        }

        .courses-info-image-subtitle {
          color: var(--gray-600);
        }

        .courses-info-float {
          position: absolute;
          border-radius: 50%;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .courses-info-float-1 {
          top: 2.5rem;
          left: 2.5rem;
          width: 1rem;
          height: 1rem;
          background: #f59e0b;
        }

        .courses-info-float-2 {
          bottom: 2.5rem;
          right: 2.5rem;
          width: 1.5rem;
          height: 1.5rem;
          background: #10b981;
        }
      `}</style>
    </section>
  );
};

export default CoursesOffered;