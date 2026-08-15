import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Code2, Sparkles, GraduationCap, ArrowRight, ArrowDown, Flame, Trophy } from 'lucide-react';
import profileImage from '../assets/images/profile_image_1784176895801.jpg';

interface HeroProps {
  onExploreProjects: () => void;
  onContact: () => void;
}

export default function Hero({ onExploreProjects, onContact }: HeroProps) {
  const [showCelebration, setShowCelebration] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleBadgeClick = () => {
    setShowCelebration(true);
    setClickCount((prev) => prev + 1);
    setTimeout(() => {
      setShowCelebration(false);
    }, 4000);
  };

  // Particles for when badge is clicked
  const celebrationParticles = Array.from({ length: 35 });

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Absolute Background Grid (Blueprint) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Decorative Gradient Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Main Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 mb-6 shadow-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">
                Robbit Akademiya Bitiruvchisi • 2 Yillik O'qish
              </span>
            </motion.div>

            {/* Name with Letter Stagger */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-100 tracking-tight leading-none mb-4">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="block text-slate-400 text-lg sm:text-xl font-mono tracking-widest uppercase mb-2 font-bold"
              >
                Assalomu alaykum, mening ismim
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="block bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent pb-2"
              >
                Sadikov
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="block bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent leading-tight"
              >
                Qahramonjon
              </motion.span>
            </h1>

            {/* Title / Role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="text-lg sm:text-2xl font-display font-semibold text-slate-300">
                13 yoshli Arduino Robot Quruvchisi & Konstruktor
              </span>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-cyan-950/50 border border-cyan-800 text-[10px] font-mono text-cyan-300 uppercase font-bold">
                <Flame className="w-3 h-3 text-cyan-400 fill-cyan-400" /> ARDUINO MAKER
              </div>
            </motion.div>

            {/* Professional bio requested by user */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-10 font-normal border-l-2 border-cyan-500/50 pl-4 py-1"
            >
              Mening yoshim <strong className="text-cyan-400 font-bold">13 da</strong>. Farg'onadagi mashhur 
              <strong className="text-purple-400 font-bold"> Robbit Akademiyasida </strong> 
              2 yildan beri elektronika, datchiklar, sxema muhandisligi va robototexnika sirlarini o'rganib kelaman. 
              IT sohasini murakkab darslar darajasida juda zo'r bilmasam-da, Arduinoda real datchikli robotlar yasash, 
              simlar va mikrokontrollerlar bilan ishlash bo'yicha kuchli tajribaga egaman. 
              Hozirgacha <strong className="text-slate-100 font-bold">4 ta musobaqada</strong> qatnashib, viloyatlararo 
              <strong className="text-cyan-400 font-bold"> "Startupfest" </strong> 
              musobaqasida kuchli 10 talikka kirdim va <strong className="text-emerald-400 font-bold">1,000,000 UZS pul mukofotini</strong> yutib oldim!
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onExploreProjects}
                className="group relative px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center gap-2">
                  Loyihalarimni Ko'rish <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <button
                onClick={onContact}
                className="px-8 py-4 rounded-xl font-bold bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 shadow-md transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                Bog'lanish <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
            </motion.div>

          </div>

          {/* Interactive Hero Graphic (Right side) */}
          <div className="lg:col-span-5 relative flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-6 mt-8 lg:mt-0">
            
            {/* 1. NEW Profile Photo Card matching user upload */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-80 h-[26rem] rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col justify-between shadow-2xl overflow-hidden group hover:border-cyan-500/40 hover:shadow-cyan-500/10 transition-all duration-300"
            >
              {/* Vibrant neon lighting edge */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-purple-500/5 opacity-40" />
              
              {/* Photo frame */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-slate-800 bg-black">
                <img
                  src={profileImage}
                  alt="Sadikov Qahramonjon - walking in the rain"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[8px] font-mono text-cyan-300 tracking-wider">
                  REAL PHOTO
                </span>
              </div>
              
              <div className="pt-3">
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold block">
                  SADIKOV QAHRAMONJON
                </span>
                <h4 className="font-display font-black text-slate-100 text-lg tracking-wide uppercase mt-1">
                  Arduino Maker
                </h4>
                <p className="text-xs text-slate-400 font-mono mt-0.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> Farg'ona, Robbit Akademiya
                </p>
              </div>
            </motion.div>

            {/* 2. Main Holographic Medal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-80 h-[26rem] rounded-2xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col items-center justify-between shadow-2xl overflow-hidden group cursor-pointer hover:border-purple-500/40 hover:shadow-purple-500/10 transition-all duration-300"
              onClick={handleBadgeClick}
            >
              {/* Inner glowing core */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-purple-500/5 opacity-30 group-hover:opacity-50 transition-opacity" />
              
              {/* Scanlines / tech matrix feel */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(241,245,249,0.02)_50%)] pointer-events-none" />

              {/* Laser beam scanning effect */}
              <motion.div
                animate={{
                  y: [-100, 400],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-0 w-full h-0.5 bg-cyan-500/30 shadow-[0_0_10px_#06b6d4] pointer-events-none"
              />

              {/* Title inside card */}
              <div className="w-full flex justify-between items-center z-10">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                  Startupvest Award Badge
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]" />
              </div>

              {/* Golden Badge Emblem */}
              <div className="relative my-4 flex items-center justify-center z-10">
                
                {/* Rotating rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute w-36 h-36 rounded-full border border-dashed border-cyan-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute w-28 h-28 rounded-full border border-dotted border-purple-500/20"
                />

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-500 via-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/25 relative z-10"
                >
                  <Trophy className="w-12 h-12 text-white" />
                  
                  {/* Floating particles around medal */}
                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-400 items-center justify-center text-[9px] text-white font-bold">10</span>
                  </span>
                </motion.div>
              </div>

              {/* Footer text of badge card */}
              <div className="text-center w-full z-10 flex flex-col items-center">
                <h3 className="font-display font-black text-slate-100 text-lg tracking-wide uppercase">
                  STARTUPVEST
                </h3>
                <p className="text-xs text-yellow-500 font-mono font-semibold tracking-wider mt-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> TOP 10 IN FERGHANA
                </p>
                <div className="mt-3 px-4 py-1.5 bg-emerald-950/40 border border-emerald-800/60 rounded-xl w-full">
                  <span className="block text-[8px] text-slate-400 uppercase tracking-widest font-mono">Yutuq Miqdori</span>
                  <span className="text-base font-mono font-black text-emerald-400 tracking-wide">
                    1 000 000 UZS
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 hover:text-cyan-400 transition-colors">
                  {clickCount > 0 ? "Yana bosing! 🎉" : "Badge ustiga bosing!"}
                </p>
              </div>
            </motion.div>

            {/* Float Card 1: 2 Years Academy */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-6 left-4 p-3 bg-slate-900 border border-slate-800 rounded-xl shadow-xl backdrop-blur-md max-w-[170px] z-20 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-wider">Muddati</span>
                <span className="text-[11px] font-bold text-slate-200">2 Yillik Amaliyot</span>
              </div>
            </motion.div>

            {/* Float Card 2: Age Indicator */}
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute -bottom-6 right-4 p-3 bg-slate-900 border border-slate-800 rounded-xl shadow-xl backdrop-blur-md max-w-[150px] z-20 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-wider">Maker yoshi</span>
                <span className="text-[11px] font-bold text-slate-200">13 Yoshda</span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Confetti celebration for badge click */}
      <AnimatePresence>
        {showCelebration && (
          <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
            {celebrationParticles.map((_, i) => {
              const xPos = Math.random() * 100; // 0 to 100%
              const size = Math.random() * 15 + 8; // 8 to 23px
              const delay = Math.random() * 0.5;
              const duration = Math.random() * 2 + 1.5;
              const color = ['#00bcd4', '#9d4edd', '#ffd700', '#10b981', '#ff4d4d'][Math.floor(Math.random() * 5)];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: '100%', x: `${xPos}%`, scale: 0, rotate: 0 }}
                  animate={{
                    opacity: [1, 1, 0],
                    y: '-10%',
                    scale: [0.5, 1.2, 0.8],
                    rotate: Math.random() * 360,
                    x: `${xPos + (Math.random() * 30 - 15)}%`
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration, delay, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    width: `${size}px`,
                    height: `${size}px`,
                    backgroundColor: color,
                    borderRadius: Math.random() > 0.5 ? '50%' : '20%',
                    filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.4))'
                  }}
                />
              );
            })}
            
            {/* Massive text greeting popup */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: [0.8, 1.1, 1], opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -50 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl max-w-sm text-center z-50"
            >
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
              <h4 className="font-display font-black text-slate-100 text-lg tracking-wide uppercase">
                Startupvest Top 10!
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                "Katta rahmat! Bu g'oliblik menda yangi startaplar yaratishga va o'qishda davom etishga ulkan ishtiyoq uyg'otdi."
              </p>
              <span className="block text-[10px] font-mono text-cyan-400 mt-3 font-semibold">
                — Sadikov Qahramonjon
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
