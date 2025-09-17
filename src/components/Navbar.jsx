import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Message from Director', href: '#message-from-director' },
    { name: 'Courses Offered', href: '#courses' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Fees', href: '#fees' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    // Close mobile menu first
    setIsMobileMenuOpen(false);
    
    // Small delay to ensure menu closes before scrolling
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        const navbarHeight = 64; // Height of the navbar (4rem = 64px)
        const elementPosition = element.offsetTop - navbarHeight;
        
        window.scrollTo({
          top: Math.max(0, elementPosition), // Ensure we don't scroll to negative position
          behavior: 'smooth'
        });
      } else {
        console.log(`Element not found for href: ${href}`);
        // Fallback: try scrolling to the top if element not found
        if (href === '#home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }, 100);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
    >
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="navbar-logo"
          >
            <div className="navbar-logo-icon">
              <span className="navbar-logo-text">A</span>
            </div>
            <div className="navbar-logo-text-container">
              <h1 className="navbar-logo-title">Aim Excello</h1>
              <p className="navbar-logo-subtitle">Academy</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="navbar-desktop">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item.href)}
                className="navbar-link"
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="navbar-mobile-button"
          >
            <svg
              className="navbar-mobile-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="navbar-mobile"
        >
          <div className="navbar-mobile-content">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => scrollToSection(item.href)}
                className="navbar-mobile-link"
              >
                {item.name}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          transition: all 0.3s ease;
          background: transparent;
        }

        .navbar-scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .navbar-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 4rem;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .navbar-logo-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .navbar-logo-text {
          color: white;
          font-weight: bold;
          font-size: 1.25rem;
        }

        .navbar-logo-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-900);
        }

        .navbar-logo-subtitle {
          font-size: 0.75rem;
          color: var(--gray-600);
        }

        .navbar-desktop {
          display: none;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .navbar-desktop {
            display: flex;
          }
        }

        .navbar-link {
          color: var(--gray-700);
          font-weight: 500;
          transition: color 0.2s ease;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
        }

        .navbar-link:hover {
          color: var(--primary-600);
        }

        .navbar-mobile-button {
          display: block;
          padding: 0.75rem;
          border-radius: 0.5rem;
          color: var(--gray-800);
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid var(--primary-200);
          cursor: pointer;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        @media (min-width: 768px) {
          .navbar-mobile-button {
            display: none;
          }
        }

        .navbar-mobile-button:hover {
          color: var(--primary-700);
          background: rgba(255, 255, 255, 1);
          border-color: var(--primary-400);
          box-shadow: 0 6px 8px -1px rgba(0, 0, 0, 0.15);
          transform: translateY(-1px);
        }

        .navbar-mobile-icon {
          width: 1.75rem;
          height: 1.75rem;
          stroke-width: 2.5;
        }

        .navbar-mobile {
          overflow: hidden;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-top: 1px solid var(--primary-200);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .navbar-mobile-content {
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        @media (min-width: 768px) {
          .navbar-mobile {
            display: none;
          }
        }

        .navbar-mobile-link {
          display: block;
          width: 100%;
          text-align: left;
          padding: 0.75rem 1rem;
          color: var(--gray-700);
          border-radius: 0.5rem;
          background: rgba(255, 255, 255, 0.7);
          border: 1px solid var(--gray-200);
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          font-size: 1rem;
        }

        .navbar-mobile-link:hover {
          color: var(--primary-700);
          background: rgba(255, 255, 255, 1);
          border-color: var(--primary-300);
          transform: translateX(4px);
          box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;