import React from 'react';
import Hero from '../components/Hero';
import AdmissionBanner from '../components/AdmissionBanner';
import Fees from '../components/Fees';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <AdmissionBanner />
      <Fees />
      <Contact />
    </div>
  );
};

export default HomePage;
