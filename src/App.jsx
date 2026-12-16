import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Instructors from './components/Instructors';
import YogaClasses from './components/YogaClasses';
import Testimonials from './components/Testimonials';
import EnquiryForm from './components/EnquiryForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [preferredClass, setPreferredClass] = useState('Hatha Yoga');
  const [enquiryType, setEnquiryType] = useState('Class Registration');

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJoinClick = () => {
    scrollToSection('enquiry');
  };

  const handleEnquireClass = (className) => {
    setPreferredClass(className);
    setEnquiryType('Class Registration');
    scrollToSection('enquiry');
  };

  return (
    <div className="app">
      <Navbar onJoinClick={handleJoinClick} />
      <main>
        <Hero
          onExploreClick={() => scrollToSection('classes')}
          onCommunityClick={() => scrollToSection('enquiry')}
        />
        <About />
        <Instructors />
        <YogaClasses onEnquireClass={handleEnquireClass} />
        <Testimonials />
        <EnquiryForm
          preferredClass={preferredClass}
          onPreferredClassChange={setPreferredClass}
          enquiryType={enquiryType}
          onEnquiryTypeChange={setEnquiryType}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
