import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Terminal, ShieldAlert, Heart, GraduationCap } from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import GraduationCountdown from './components/GraduationCountdown';
import BattleArenaGame from './components/BattleArenaGame';
import AboutMe from './components/AboutMe';
import AcademySkills from './components/AcademySkills';
import Projects from './components/Projects';
import AudioSynthesizer from './components/AudioSynthesizer';
import HonorsDiploma from './components/HonorsDiploma';
import Timeline from './components/Timeline';
import Contact from './components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show Back-to-Top bubble
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to sync current viewport position with Navigation Header active states
  useEffect(() => {
    const sections = [
      'hero', 
      'graduation-countdown', 
      'battle-arena',
      'about', 
      'skills', 
      'projects', 
      'buzzer-synth',
      'diploma-honors',
      'timeline', 
      'contact'
    ];
    
    // Custom observer settings suitable for responsive sections
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -50% 0px',
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    setActiveSection('hero');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#111111] text-slate-100 selection:bg-[#FFD700]/20 selection:text-[#FFD700] overflow-x-hidden">
      
      {/* Dynamic Background Glowing Blobs (Gold & Amber Colors) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-[#FFD700]/5 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[35%] right-[5%] w-[35vw] h-[35vw] bg-amber-500/5 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '11s' }} />
        <div className="absolute bottom-[25%] left-[10%] w-[45vw] h-[45vw] bg-yellow-500/4 rounded-full blur-[160px] animate-pulse" style={{ animationDuration: '13s' }} />
        <div className="absolute bottom-[5%] right-[15%] w-[30vw] h-[30vw] bg-amber-500/4 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '9s' }} />
      </div>

      {/* Background visual ambience scanline overlay */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(rgba(255,255,255,0)_70%,rgba(17,17,17,0.3)_100%)] z-30" />
      
      {/* 1. Header Navigation */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* 2. Main Page Sections */}
      <main className="relative z-10">
        {/* Hero Section */}
        <Hero 
          onExploreProjects={() => scrollToSection('projects')} 
          onContact={() => scrollToSection('contact')} 
        />

        {/* Live Graduation Exam Countdown Banner */}
        <GraduationCountdown 
          onExploreProjects={() => scrollToSection('projects')} 
        />
        
        {/* Playable 2D Robot Combat Battle Arena Minigame */}
        <BattleArenaGame />

        {/* Divider lines */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent" />
        </div>

        {/* About Me Section */}
        <AboutMe />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent" />
        </div>

        {/* Academy Skills Sandbox Section */}
        <AcademySkills />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent" />
        </div>

        {/* Projects Showcase & Simulator */}
        <Projects />

        {/* Interactive Arduino Piezo Buzzer Synthesizer & Soundboard */}
        <AudioSynthesizer />

        {/* Official Robbit Academy 3D Honors Diploma & Medals */}
        <HonorsDiploma />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent" />
        </div>

        {/* Competitions Vertical Milestone Map */}
        <Timeline />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent" />
        </div>

        {/* Contact Bento & Guestbook Wall */}
        <Contact />
      </main>

      {/* 3. Footer */}
      <footer className="bg-[#090d16] border-t border-slate-900 py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shadow-sm">
              <Terminal className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <span className="font-display font-bold text-slate-100 text-sm tracking-wider">
                SAD1KOV<span className="text-cyan-400">__</span>
              </span>
              <p className="text-[10px] text-slate-500 font-mono -mt-1 uppercase">
                Robbit Academy Graduate
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400 font-mono text-center md:text-left flex items-center gap-1.5 justify-center">
            <span>© 2026 Sadikov Qahramonjon. Barcha huquqlar himoyalangan.</span>
            <span className="text-slate-700">|</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> & Robbit lessons
            </span>
          </p>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shadow-sm">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>ROBBIT CLASS OF 2026</span>
          </div>

        </div>
      </footer>

      {/* 4. Floating back to top trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:scale-110 active:scale-95 transition-all cursor-pointer border border-cyan-400/20"
            title="Yuqoriga qaytish"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
