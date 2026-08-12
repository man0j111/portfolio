import React, { useState, useEffect } from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <BackgroundCanvas theme={theme} />
      <Navbar theme={theme} setTheme={setTheme} onOpenResume={() => setResumeOpen(true)} />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
