
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import ProjectGallery from './components/ProjectGallery';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-cyan-100 selection:text-cyan-900">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-100/40 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100/40 blur-[120px] rounded-full"></div>
      </div>

      <Header />
      
      <main>
        <Hero />
        <TechStack />
        <ProjectGallery />
      </main>

      <Footer />
    </div>
  );
};

export default App;
