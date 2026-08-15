import React from 'react';
import { motion } from 'motion/react';
import { Star, Award, GraduationCap, Flame, Compass, Brain } from 'lucide-react';

export default function AboutMe() {
  const cards = [
    {
      icon: <GraduationCap className="w-6 h-6 text-cyan-400" />,
      title: "Robbit Akademiya",
      description: "2 yillik mukammal darslarda elektronika asoslari, datchiklar, tranzistor va relyelar ishlashi hamda datchik darslarini va murakkab Arduino algoritmlarini o'rgandim.",
      badge: "2 YILLIK ARDUINO TA'LIM"
    },
    {
      icon: <Award className="w-6 h-6 text-purple-400" />,
      title: "Startupvest G'olibi",
      description: "Farg'onadagi Startupvest viloyat tanlovida Arduino datchikli loyihamiz bilan kuchli 10 talikka kirdik va 1,000,000 so'm pul mukofotini yutib oldik.",
      badge: "VILOYAT TOP 10"
    },
    {
      icon: <Brain className="w-6 h-6 text-emerald-400" />,
      title: "Muhandislik Maqsadim",
      description: "Mening maqsadim shunchaki robot yasash emas, balki odamlarga real foydasi tegadigan, hayotni qulaylashtiradigan elektron va aqlli datchikli qurilmalar yaratishdir.",
      badge: "MAQSAD"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-3/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-cyan-400 tracking-wider uppercase mb-3 shadow-md"
          >
            <Compass className="w-3.5 h-3.5" /> Tarixim & Maqsadim
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-slate-100 tracking-tight"
          >
            Men Haqimda <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400">Batafsil</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed"
          >
            13 yoshdaman, lekin har kuni yangi sxemalar va robotlar ustida datchiklar bilan tajriba o'tkazaman. Robbit Akademiyasidagi 2 yillik robototexnika darslari hayotimni mutlaqo o'zgartirdi.
          </motion.p>
        </div>

        {/* Narrative & Stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Text Narrative Block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-10 flex flex-col justify-center relative group overflow-hidden shadow-2xl backdrop-blur-md"
          >
            {/* Background glowing line */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-500" />
            
            <h3 className="font-display font-black text-slate-100 text-2xl sm:text-3xl mb-6">
              "Kichik yosh, ulkan <span className="text-cyan-400">maqsadlar</span>"
            </h3>
            
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Mening ismim Qahramonjon. Yoshim 13 da bo'lsa ham, Arduino kontrollerlari, simlar va datchiklar bilan ishlash bo'yicha 2 yillik tajribaga egaman. Farg'onadagi <strong className="text-cyan-400">Robbit Akademiyasida</strong> robot yasash, elektronika elementlari bilan ishlash, payvandlash (soldering) va mikrokontrollerlarga C++ tilida kod yozish sirlarini mukammal egalladim.
              </p>
              <p>
                IT darslarini juda datchikli darajada (jismoniy robotlar yaratish, servo motorlar, datchiklar, Bluetooth boshqaruvi) mukammal bilaman. To'liq sxemalar asosida murakkab robotlarni osongina yig'ish bo'yicha juda kuchli ko'nikmaga egaman.
              </p>
              <p>
                Startupvest musobaqasida ham o'zimning aynan mana shu Arduino sxemalar asosida yasalgan datchikli aqlli prototip loyiham bilan qatnashib, katta yoshli ishtirokchilar orasida o'z fikrimni himoya qildim va kuchli 10 talikka kirib 1,000,000 so'm mukofotni qo'lga kiritdim!
              </p>
            </div>

            {/* Quick quote decoration */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center gap-4">
              <span className="text-4xl text-cyan-400 font-serif leading-none">“</span>
              <p className="text-slate-400 italic text-xs sm:text-sm">
                Asl muhandislik – datchiklarni to'g'ri ulash, to'g'ri kod yozish va robotning maydonda real harakatlanishidir!
              </p>
            </div>
          </motion.div>

          {/* Right Stats Quick Bento Block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Stat 1: Musobaqalar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between hover:border-cyan-500/40 hover:shadow-cyan-500/5 transition-all group shadow-xl backdrop-blur-md"
            >
              <div>
                <span className="block text-3xl sm:text-4xl font-mono font-black text-cyan-400 tracking-wider">
                  4 +
                </span>
                <span className="text-sm font-semibold text-slate-200 mt-1 block">
                  Musobaqalar Ishtirokchisi
                </span>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Respublika va viloyat miqyosida
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-inner">
                <Star className="w-6 h-6 fill-cyan-400/25" />
              </div>
            </motion.div>

            {/* Stat 2: Tajriba yillari */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between hover:border-purple-500/40 hover:shadow-purple-500/5 transition-all group shadow-xl backdrop-blur-md"
            >
              <div>
                <span className="block text-3xl sm:text-4xl font-mono font-black text-purple-400 tracking-wider">
                  2 YIL
                </span>
                <span className="text-sm font-semibold text-slate-200 mt-1 block">
                  Robbit Akademiyasi Bitiruvchisi
                </span>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Arduino va Amaliy Fizika yo'nalishi
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform shadow-inner">
                <GraduationCap className="w-6 h-6" />
              </div>
            </motion.div>

            {/* Stat 3: Loyihalar soni */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between hover:border-emerald-500/40 hover:shadow-emerald-500/5 transition-all group shadow-xl backdrop-blur-md"
            >
              <div>
                <span className="block text-3xl sm:text-4xl font-mono font-black text-emerald-400 tracking-wider">
                  3 ta
                </span>
                <span className="text-sm font-semibold text-slate-200 mt-1 block">
                  Mukammal Amaliy Robotlar
                </span>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Arduino, datchik va motorlar asosida
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shadow-inner">
                <Flame className="w-6 h-6 fill-emerald-500/10" />
              </div>
            </motion.div>

          </div>

        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between group shadow-2xl backdrop-blur-md hover:scale-[1.02] hover:shadow-cyan-500/5 duration-300"
            >
              <div>
                <div className="mb-4 flex justify-between items-start">
                  <div className="p-3 bg-slate-950 rounded-xl group-hover:scale-110 transition-transform shadow-inner border border-slate-800">
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 font-bold">
                    {card.badge}
                  </span>
                </div>
                <h4 className="font-display font-bold text-slate-100 text-lg mb-2">
                  {card.title}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
