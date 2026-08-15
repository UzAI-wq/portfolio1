import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, Instagram, Send, Phone } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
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
    { id: 'hero', label: 'Asosiy' },
    { id: 'graduation-countdown', label: 'Bitiruv Taymeri ⏱️' },
    { id: 'battle-arena', label: 'Jang Maydoni 🎮' },
    { id: 'projects', label: 'Loyihalar (7)' },
    { id: 'buzzer-synth', label: 'Buzzer Pianino 🎵' },
    { id: 'diploma-honors', label: 'Diplom & Medallar 🎖️' },
    { id: 'skills', label: 'Sandbox' },
    { id: 'timeline', label: 'Musobaqalar' },
    { id: 'contact', label: "Bog'lanish" },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080B11]/90 backdrop-blur-md border-b border-slate-900 py-3 shadow-lg shadow-black/25'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center p-[1px] shadow-lg shadow-cyan-500/10">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Terminal className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="font-display font-black text-slate-100 text-lg tracking-wider block">
                SAD1KOV<span className="text-cyan-400">__</span>
              </span>
              <span className="block text-[10px] font-mono text-slate-400 tracking-widest uppercase -mt-1 font-bold">
                Robbit Academy Graduate
              </span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${
                    isActive ? 'text-cyan-400 font-extrabold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Contacts Header */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://t.me/Sad1kov_7"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-900 hover:bg-cyan-500/10 border border-slate-800 hover:border-cyan-500/30 rounded-lg text-slate-300 hover:text-cyan-400 shadow-md transition-all"
              title="Telegram"
            >
              <Send className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/sad1kov__7"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-900 hover:bg-purple-500/10 border border-slate-800 hover:border-purple-500/30 rounded-lg text-slate-300 hover:text-purple-400 shadow-md transition-all"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="tel:880060813"
              className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 hover:from-cyan-500/20 hover:to-purple-500/20 border border-cyan-500/30 rounded-lg text-xs font-mono text-cyan-400 transition-all font-bold shadow-md"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              88 006 08 13
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-900 border border-slate-800 shadow-md"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[73px] bg-[#080B11]/95 backdrop-blur-xl border-b border-slate-900 z-40 p-6 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 text-cyan-400 shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-slate-900 pt-4 flex flex-col gap-3">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider pl-4">
                Bog'lanish
              </span>
              <div className="flex items-center gap-3 pl-4">
                <a
                  href="https://t.me/Sad1kov_7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-900 rounded-lg text-slate-300 hover:text-cyan-400 border border-slate-800"
                >
                  <Send className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com/sad1kov__7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-900 rounded-lg text-slate-300 hover:text-purple-400 border border-slate-800"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="tel:880060813"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg text-sm font-mono text-cyan-400 border border-cyan-500/30 font-bold"
                >
                  <Phone className="w-4 h-4" />
                  88 006 08 13
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
