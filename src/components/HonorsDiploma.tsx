import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Trophy, Star, ShieldCheck, Sparkles, CheckCircle2, FileText, Download, ExternalLink, QrCode } from 'lucide-react';

export default function HonorsDiploma() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;

    const rX = ((y - centerY) / centerY) * -12;
    const rY = ((x - centerX) / centerX) * 12;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <section id="diploma-honors" className="py-20 relative overflow-hidden bg-[#0a0a0d] border-t border-[#1e1e28]">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1a1a24] border border-[#FFD700]/30 rounded-full text-xs font-mono text-[#FFD700] uppercase tracking-wider mb-3 shadow">
            <Award className="w-3.5 h-3.5" /> Rasmiy Yutuqlar & Bitiruv Attestatsiyasi
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight">
            Robbit Akademiyasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-amber-300 to-yellow-500">Oltin Diplomi & Medali</span>
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            2024 - 2026 yillar mobaynida robototexnika, mikrokontrollerlar muhandisligi hamda C++ dasturlash yo'nalishlarida erishilgan rasmiy mukofotlar va 3D gologrammali bitiruv diplomi.
          </p>
        </div>

        {/* 3D Interactive Card Showcase */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: 3D Holographic Certificate Box */}
          <div className="lg:col-span-7 flex justify-center perspective-1000">
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              animate={{
                rotateX,
                rotateY,
                scale: isHovered ? 1.02 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="relative w-full max-w-lg bg-gradient-to-br from-[#1b1b22] via-[#121216] to-[#09090c] p-6 sm:p-8 rounded-3xl border-2 border-[#FFD700]/50 shadow-2xl shadow-[#FFD700]/10 overflow-hidden cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
              onClick={() => setShowCertificateModal(true)}
            >
              {/* Holographic Shine Effect Overlay */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-40 mix-blend-color-dodge transition-opacity duration-300"
                style={{
                  background: isHovered 
                    ? `radial-gradient(circle at ${(rotateY + 12) * 4}% ${(-rotateX + 12) * 4}%, rgba(255,215,0,0.4), transparent 60%)` 
                    : 'none'
                }}
              />

              {/* Certificate Inner Frame */}
              <div className="border border-[#FFD700]/30 rounded-2xl p-5 sm:p-6 bg-black/40 backdrop-blur-md relative space-y-4">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#333344] pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#FFD700] text-black flex items-center justify-center font-bold font-display shadow">
                      R
                    </div>
                    <div>
                      <span className="font-display font-black text-xs sm:text-sm text-white tracking-widest block">
                        ROBBIT ACADEMY
                      </span>
                      <span className="text-[9px] font-mono text-[#FFD700] uppercase block -mt-0.5 font-bold">
                        Oltin Bitiruv Diplomi
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-md font-bold">
                    <ShieldCheck className="w-3 h-3" /> VERIFIED
                  </div>
                </div>

                {/* Recipient */}
                <div className="text-center py-2 space-y-1">
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Ushbu diplom bilan taqdirlanadi:</p>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FFD700] to-amber-400">
                    SADIKOV QAHRAMONJON
                  </h3>
                  <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed pt-1">
                    "Robototexnika, C++ & IoT Dasturlash, Avtonom Jangovar Robotlar Muhandisligi" 2 yillik to'liq kursini a'lo baholar bilan tamomlagani uchun.
                  </p>
                </div>

                {/* Badges and Gold Seal */}
                <div className="flex items-center justify-between pt-3 border-t border-[#333344]">
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">Seriya Raqami:</div>
                    <div className="text-xs font-mono font-bold text-[#FFD700]">ROBBIT-2026-SAD1KOV-007</div>
                  </div>

                  {/* Gold Ribbon Seal */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FFD700] via-amber-400 to-yellow-600 border-2 border-white flex flex-col items-center justify-center text-black shadow-lg shadow-[#FFD700]/30 transform rotate-6">
                    <Trophy className="w-5 h-5 fill-black" />
                    <span className="text-[8px] font-black font-display uppercase">HONORS</span>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <span className="text-[10px] font-mono text-slate-400 flex items-center justify-center gap-1 hover:text-[#FFD700] transition-colors">
                    <Sparkles className="w-3 h-3 text-[#FFD700]" /> Katta formatda ko'rish uchun bosing (3D Touch)
                  </span>
                </div>

              </div>
            </motion.div>
          </div>

          {/* Right: Honors & Achievements Highlights */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-5 rounded-2xl bg-[#14141c] border border-[#2b2b3a] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-[#FFD700]">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm">Startupfest 2025 Chempioni</h4>
                  <p className="text-xs text-[#FFD700] font-mono font-bold">1,000,000 UZS Mukofot Jamg'armasi</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                RoboSumo startap loyihasi bilan yosh robototexniklar festivalida 1-o'rinni egallab, grant sovrini bilan taqdirlangan.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#14141c] border border-[#2b2b3a] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm">Robbit Academy Top Talaba</h4>
                  <p className="text-xs text-purple-400 font-mono font-bold">2 Yillik Mukammal Baholar</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                7 ta mustaqil loyihani Arduino, IoT va AI arxitekturalarida muvaffaqiyatli himoya qilgan eng yosh bitiruvchilardan biri (13 yosh).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#14141c] border border-[#2b2b3a] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm">Bitiruv Himoyasi (17-kun)</h4>
                  <p className="text-xs text-emerald-400 font-mono font-bold">100% Tayyorlik Ko'rsatkichi</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Barcha simulyatorlar, C++ manba kodlari va texnik hisobotlar to'liq tayyorlangan.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Fullscreen Certificate Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-full max-w-2xl bg-[#121218] border-2 border-[#FFD700] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 text-center"
          >
            <button
              onClick={() => setShowCertificateModal(false)}
              className="absolute top-4 right-4 p-2 bg-[#222] hover:bg-[#FFD700] hover:text-black text-white rounded-full transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="w-16 h-16 rounded-2xl bg-[#FFD700] text-black flex items-center justify-center mx-auto shadow-xl">
              <Trophy className="w-8 h-8" />
            </div>

            <div>
              <div className="text-xs font-mono text-[#FFD700] uppercase tracking-widest font-bold">ROBBIT ACADEMY RASMIY BITIRUV GUVOHNOMASI</div>
              <h3 className="text-3xl font-display font-black text-white mt-1">SADIKOV QAHRAMONJON</h3>
              <p className="text-xs font-mono text-slate-400 mt-1">ID: ROBBIT-2026-SAD1KOV-007 • 2024-2026</p>
            </div>

            <div className="p-4 bg-black/40 rounded-2xl border border-[#333] text-xs text-slate-300 leading-relaxed text-left space-y-2">
              <p>✅ <b>Kurs nomi:</b> Professional Robototexnika, C++ Dasturlash va Avtonom Tizimlar</p>
              <p>✅ <b>Himoya qilingan loyihalar:</b> RoboSumo, Robofutbol, Robowar Flamethrower, Aqlli Uy, Aqlli Issiqxona, AI Vision Konveyer, IoT Telegram Bot</p>
              <p>✅ <b>Mukofot:</b> Startupfest 2025 1,000,000 UZS G'olibi</p>
              <p>✅ <b>Status:</b> Bitiruv Imtihoniga To'liq Tasdiqlangan (Honors Graduate)</p>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-6 py-2.5 bg-[#FFD700] hover:bg-amber-400 text-black font-display font-bold text-xs rounded-xl shadow-lg cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Sertifikatni Chop Etish / PDF
              </button>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="px-6 py-2.5 bg-[#222] hover:bg-[#333] text-white font-display font-bold text-xs rounded-xl border border-[#444] cursor-pointer"
              >
                Yopish
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
