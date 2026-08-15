import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Calendar, MapPin, Award, Target, Sparkles } from 'lucide-react';
import { Milestone } from '../types';

export default function Timeline() {
  const milestones: Milestone[] = [
    {
      id: 'm1',
      title: "Robbit Robotics Hackathon",
      subtitle: "Mening eng birinchi jamoaviy musobaqam",
      description: "Robbit Akademiyasiga kirganimdan 6 oy o'tgach, ilk bor jamoaviy robototexnika hackathonida qatnashdim. Biz datchiklar yordamida qora chiziqdan adashmay yuradigan 'Line Follower' robotini yasadik. Bu musobaqa menga jamoada ishlash va stress ostida tezkor kod yozishni o'rgatdi.",
      date: "May, 2024",
      achievement: "Hakamlar e'tirofi",
      type: 'learning'
    },
    {
      id: 'm2',
      title: "Fergana Tech Cup - Shahar Musobaqasi",
      subtitle: "Aqlli Uy texnologiyalari taqdimoti",
      description: "Farg'ona shahridagi barcha yosh dasturchilar ishtirok etgan musobaqa. ESP8266 mikrokontrolleri yordamida chiroqlarni masofadan boshqaruvchi 'Smart Home' prototipini namoyish qildik. Ushbu loyihamiz bilan shahar miqyosida alohida e'tirof etildik.",
      date: "Noyabr, 2024",
      achievement: "Yosh Istiqbolli Jamoa",
      type: 'competition'
    },
    {
      id: 'm3',
      title: "Respublika Robo-Start Tanlovi",
      subtitle: "Toshkentda o'tkazilgan milliy chempionat",
      description: "O'zbekiston miqyosidagi yoshlar o'rtasidagi yirik chempionat. Ultratovush datchikli 'Rahmat aytuvchi' aqlli chiqindi qutisi loyihasi bilan qatnashdik. 80 dan ortiq jamoalar ichida kuchli 15 talikka kirdik va eng chiroyli konstruksiya nominatsiyasini oldik.",
      date: "Iyun, 2025",
      achievement: "Respublika TOP 15",
      type: 'competition'
    },
    {
      id: 'm4',
      title: "STARTUPFEST Viloyatlararo Musobaqasi",
      subtitle: "Fergana Valley Startups - Biznes va Texnologiya",
      description: "Viloyatlararo bo'lib o'tgan eng nufuzli startap tanlovi. Unda biz 'EcoFergana' aqlli saralash tizimi va uning datchikli tarozilarini taqdim etdik. 13 yoshli jamoa sifatida yuzlab katta yoshli loyihalar orasidan kuchli 10 talikka (TOP 10) kirib, 1,000,000 UZS g'oliblik pul mukofotini qo'lga kiritdik!",
      date: "Mart, 2026",
      achievement: "TOP 10 G'OLIBI & 1 000 000 UZS",
      type: 'award'
    }
  ];

  return (
    <section id="timeline" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Decorative grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e902_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e902_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-cyan-400 tracking-wider uppercase mb-3 font-bold shadow-md"
          >
            <Trophy className="w-3.5 h-3.5 text-cyan-400" /> 4 yirik musobaqalar yo'li
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-slate-100 tracking-tight">
            Muvaffaqiyatlar <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400">Xaritasi</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Robbit Akademiyasidagi 2 yillik tajribam shunchaki o'qish emas, balki g'oyalarni raqobatbardosh startap darajasiga olib chiqish darslari bo'ldi. Quyida ishtirok etgan 4 ta yirik musobaqam va erishgan natijalarim:
          </p>
        </div>

        {/* Timeline Line Graphics */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical central bar (visible on desktop) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-slate-800 hidden md:block" />
          
          {/* Vertical progress bar glowing overlay */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500/30 via-purple-500/30 to-yellow-500/30 opacity-60 hidden md:block shadow-sm" />

          {/* Timeline Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isClimax = milestone.type === 'award';
              
              return (
                <div key={milestone.id} className="relative flex flex-col md:flex-row items-center justify-between">
                  
                  {/* Left Side (Desktop: Content or Blank) */}
                  <div className={`w-full md:w-[45%] ${isEven ? 'md:text-right md:order-1' : 'md:order-2 md:text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className={`p-6 rounded-2xl border bg-slate-900/60 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:scale-[1.01] hover:shadow-cyan-500/5 group relative overflow-hidden ${
                        isClimax 
                          ? 'border-yellow-500/50 bg-gradient-to-br from-slate-900/60 via-slate-900/80 to-yellow-500/5' 
                          : 'border-slate-800'
                      }`}
                    >
                      {/* Highlight border on top for active climax */}
                      {isClimax && (
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600" />
                      )}

                      <div className={`flex items-center gap-2 mb-3 text-xs font-mono text-cyan-400 font-bold justify-start ${isEven ? 'md:justify-end' : ''}`}>
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{milestone.date}</span>
                        <span className="text-slate-300">•</span>
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{isClimax ? "Farg'ona" : milestone.id === 'm3' ? 'Toshkent' : "Robbit Lab"}</span>
                      </div>

                      <h3 className="font-display font-black text-slate-100 text-xl mb-1.5 group-hover:text-cyan-400 transition-colors">
                        {milestone.title}
                      </h3>
                      
                      <h4 className="text-slate-400 text-xs font-semibold font-mono mb-4 italic">
                        {milestone.subtitle}
                      </h4>

                      <p className="text-slate-300 text-sm leading-relaxed mb-5">
                        {milestone.description}
                      </p>

                      {milestone.achievement && (
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold ${
                          isClimax 
                            ? 'bg-yellow-950/60 border border-yellow-800 text-yellow-400 animate-pulse' 
                            : 'bg-cyan-950/60 border border-cyan-800 text-cyan-400'
                        }`}>
                          {isClimax ? <Sparkles className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
                          <span>{milestone.achievement}</span>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute md:left-1/2 md:-translate-x-1/2 my-4 md:my-0 flex items-center justify-center z-10 md:order-3">
                    <motion.div
                      whileInView={{ scale: [0.8, 1.1, 1], rotate: isClimax ? [0, 15, 0] : 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-md ${
                        isClimax
                          ? 'bg-yellow-500 border-yellow-600 text-yellow-950 shadow-yellow-500/20'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      {isClimax ? <Trophy className="w-5 h-5 fill-yellow-950/10" /> : <Target className="w-5 h-5 text-cyan-400" />}
                    </motion.div>
                  </div>

                  {/* Right Side (Desktop: Blank Spacer or Content) */}
                  <div className={`w-full md:w-[45%] hidden md:block ${isEven ? 'md:order-2' : 'md:order-1'}`} />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
