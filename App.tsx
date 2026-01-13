import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import ProjectGallery from './components/ProjectGallery';
import Footer from './components/Footer';
import BHCPFDashboard from './components/BHCPFDashboard';

const App: React.FC = () => {
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen selection:bg-green-100 selection:text-green-900">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-100/40 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100/40 blur-[120px] rounded-full"></div>
      </div>

      <Header />
      
      <main>
        <Hero />
        <TechStack />
        <ProjectGallery onShowDashboard={() => setShowDashboard(true)} />
      </main>

      <Footer />

      {showDashboard && (
        <BHCPFDashboard onClose={() => setShowDashboard(false)} />
      )}
    </div>
  );
};

export default App;