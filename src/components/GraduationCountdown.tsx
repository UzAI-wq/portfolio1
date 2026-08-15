import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, Clock, Calendar, Sparkles, CheckCircle, 
  AlertCircle, Trophy, Bell, ChevronRight, Zap, Target, BookOpen
} from 'lucide-react';

interface GraduationCountdownProps {
  onExploreProjects?: () => void;
}

export default function GraduationCountdown({ onExploreProjects }: GraduationCountdownProps) {
  // Target: 17th of the month at 14:00 (2:00 PM)
  const getTargetDate = () => {
    const now = new Date();
    let target = new Date(now.getFullYear(), now.getMonth(), 17, 14, 0, 0, 0);
    // If today is past the 17th 14:00, target next month 17th
    if (now.getTime() > target.getTime()) {
      target = new Date(now.getFullYear(), now.getMonth() + 1, 17, 14, 0, 0, 0);
    }
    return target;
  };

  const [targetDate] = useState<Date>(getTargetDate());
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalMinutes: 0,
    totalSeconds: 0,
    totalHours: 0,
    isCompleted: false,
  });

  const [notificationActive, setNotificationActive] = useState(false);

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          totalMinutes: 0,
          totalSeconds: 0,
          totalHours: 0,
          isCompleted: true,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      const totalMinutes = Math.floor(difference / (1000 * 60));
      const totalSeconds = Math.floor(difference / 1000);
      const totalHours = Math.floor(difference / (1000 * 60 * 60));

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        totalMinutes,
        totalSeconds,
        totalHours,
        isCompleted: false,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Exam defense subjects
  const defenseChecklist = [
    { name: "RoboSumo & Robofutbol sport robotlari", status: "Tayyor (100%)", icon: "🤖" },
    { name: "Robowar - Og'ir jangovar robot va olov purkagich", status: "Sinovdan o'tdi (100%)", icon: "⚔️" },
    { name: "Aqlli Uy & RFID xavfsizlik tizimi", status: "Tayyor (100%)", icon: "🏡" },
    { name: "Aqlli Issiqxona avto-agrotexnikasi", status: "Tayyor (100%)", icon: "🌱" },
    { name: "AI Vision & Telegram Bot telemetriya dasturlari", status: "Tayyor (100%)", icon: "⚡" },
  ];

  return (
    <section id="graduation-countdown" className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl bg-gradient-to-b from-[#1c1c1c] via-[#141414] to-[#0e0e0e] border border-[#FFD700]/30 p-6 sm:p-10 shadow-2xl overflow-hidden"
      >
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#FFD700]/10 blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none select-none">
          <GraduationCap className="w-64 h-64 text-[#FFD700]" />
        </div>

        <div className="relative z-10">
          {/* Header Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#444444]/40">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 border border-[#FFD700]/40 flex items-center justify-center text-[#FFD700] shadow-inner">
                <GraduationCap className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#FFD700] bg-[#FFD700]/10 px-2.5 py-0.5 rounded-full border border-[#FFD700]/20">
                    Jonli Taymer • 17-kun Soat 14:00
                  </span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-black text-white mt-1">
                  Robbit Akademiyasi Bitiruv Imtihoniga Qolgan Vaqt
                </h2>
              </div>
            </div>

            {/* Quick action info badge */}
            <div className="flex items-center gap-2 bg-[#222222] border border-[#444444] px-4 py-2 rounded-xl text-xs font-mono text-slate-300">
              <Calendar className="w-4 h-4 text-[#FFD700]" />
              <span>Bitiruv sanasi: <strong className="text-white">17-kun, soat 14:00 (Kunduzgi 2:00)</strong></span>
            </div>
          </div>

          {/* MAIN COUNTDOWN GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {/* Days */}
            <div className="bg-[#111111] border border-[#333333] hover:border-[#FFD700]/50 transition-all rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-lg relative group">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-[#FFD700] tracking-tight group-hover:scale-105 transition-transform">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-mono text-slate-400 uppercase tracking-widest mt-2 font-bold">
                Kun (Days)
              </span>
            </div>

            {/* Hours */}
            <div className="bg-[#111111] border border-[#333333] hover:border-[#FFD700]/50 transition-all rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-lg relative group">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight group-hover:scale-105 transition-transform">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-mono text-slate-400 uppercase tracking-widest mt-2 font-bold">
                Soat (Hours)
              </span>
            </div>

            {/* Minutes (Daqiqalar) */}
            <div className="bg-[#111111] border border-[#FFD700]/40 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-xl relative group bg-gradient-to-b from-[#1a180e] to-[#111111]">
              <div className="absolute -top-2.5 bg-[#FFD700] text-black font-extrabold text-[9px] uppercase px-2 py-0.5 rounded-full font-mono shadow">
                Asosiy Ko'rsatkich
              </div>
              <span className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-[#FFD700] tracking-tight group-hover:scale-105 transition-transform">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-mono text-[#FFD700] uppercase tracking-widest mt-2 font-bold">
                Daqiqa (Minut)
              </span>
            </div>

            {/* Seconds */}
            <div className="bg-[#111111] border border-[#333333] hover:border-[#FFD700]/50 transition-all rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-lg relative group">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-slate-200 tracking-tight font-mono group-hover:scale-105 transition-transform">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-mono text-slate-400 uppercase tracking-widest mt-2 font-bold">
                Soniya (Sec)
              </span>
            </div>
          </div>

          {/* TOTAL MINUTES & STATS HIGHLIGHT BANNER */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Total Minutes Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#181818] border border-[#FFD700]/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#FFD700]/10 text-[#FFD700]">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Jami qolgan vaqt:</div>
                  <div className="text-xl sm:text-2xl font-black font-display text-white">
                    <span className="text-[#FFD700]">{timeLeft.totalMinutes.toLocaleString()}</span> minut
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-500 bg-[#111111] px-2.5 py-1 rounded border border-[#333]">
                {timeLeft.totalHours} soat
              </span>
            </div>

            {/* Total Seconds Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#181818] border border-[#333333] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Aniq soniyalar soni:</div>
                  <div className="text-xl sm:text-2xl font-black font-display text-white font-mono">
                    {timeLeft.totalSeconds.toLocaleString()} <span className="text-xs text-slate-400">sek</span>
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded border border-emerald-800">
                Jonli
              </span>
            </div>

            {/* Readiness Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#181818] border border-[#333333] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Bitiruv tayyorgarligi:</div>
                  <div className="text-xl sm:text-2xl font-black font-display text-emerald-400">
                    100% TAYYOR
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono text-[#FFD700] bg-[#FFD700]/10 px-2.5 py-1 rounded border border-[#FFD700]/20">
                7 Ta Loyiha
              </span>
            </div>
          </div>

          {/* DEFENSE CHECKLIST & QUICK ACCORDION */}
          <div className="bg-[#141414] rounded-2xl p-5 sm:p-6 border border-[#2d2d2d]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm sm:text-base font-display font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#FFD700]" />
                Bitiruv Imtihonida Taqdim Qilinadigan Asosiy Loyihalar:
              </h3>
              {onExploreProjects && (
                <button
                  onClick={onExploreProjects}
                  className="text-xs font-mono font-bold text-[#FFD700] hover:text-amber-300 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  Hammasini ko'rish <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {defenseChecklist.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between bg-[#1b1b1b] border border-[#292929] hover:border-[#444] rounded-xl px-3.5 py-2.5 text-xs transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{item.icon}</span>
                    <span className="text-slate-200 font-medium">{item.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
