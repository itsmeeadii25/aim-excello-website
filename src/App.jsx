import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MessageFromDirector from './components/MessageFromDirector';
import AdmissionBanner from './components/AdmissionBanner';
import WhyChooseUs from './components/WhyChooseUs';
import CoursesOffered from './components/CoursesOffered';
import Fees from './components/Fees';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <MessageFromDirector />
      <AdmissionBanner />
      <WhyChooseUs />
      <CoursesOffered />
      <Fees />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
