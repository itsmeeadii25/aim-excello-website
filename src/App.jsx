import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MessageFromDirectorPage from './pages/MessageFromDirectorPage';
import CoursesOfferedPage from './pages/CoursesOfferedPage';
import WhyChooseUsPage from './pages/WhyChooseUsPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/message-from-director" element={<MessageFromDirectorPage />} />
          <Route path="/courses" element={<CoursesOfferedPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
