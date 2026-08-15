import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Instagram, Phone, Copy, Check, MessageSquare, Terminal, Calendar, Sparkles } from 'lucide-react';

interface ContactMessage {
  id: string;
  name: string;
  contact: string;
  text: string;
  date: string;
}

export default function Contact() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedTg, setCopiedTg] = useState(false);
  
  // Guestbook states
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [formName, setFormName] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formText, setFormText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  // Load guestbook messages from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('qahramonjon_guestbook_v1');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        initializeDefaultMessages();
      }
    } else {
      initializeDefaultMessages();
    }
  }, []);

  const initializeDefaultMessages = () => {
    const defaults: ContactMessage[] = [
      {
        id: 'def1',
        name: "Abdug'ofur aka (Mentor)",
        contact: "@robbit_lead",
        text: "Qahramonjon, akademiyamizning eng yosh va intiluvchan talabalaridan biri bo'lding. STARTUPFEST dagi g'oliblik munosabati bilan yana bir bor tabriklayman! Kelajaging porloq.",
        date: "2026-07-12 14:32"
      },
      {
        id: 'def2',
        name: "Jasurbek (Dasturchi)",
        contact: "+998 90 123-xx-xx",
        text: "Ajoyib portfolio yasalibdi, animatsiyalar hamda loyihalar simulyatori juda realistik chiqqan! Portfoliodagi sandbox terminali daxshat, o'zim ham test qilib ko'rdim. Omad!",
        date: "2026-07-13 10:15"
      }
    ];
    setMessages(defaults);
    localStorage.setItem('qahramonjon_guestbook_v1', JSON.stringify(defaults));
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText('880060813');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyTg = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText('@Sad1kov_7');
    setCopiedTg(true);
    setTimeout(() => setCopiedTg(false), 2000);
  };

  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formText) return;

    setIsSending(true);
    
    // Simulate server write delay
    setTimeout(() => {
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      const newMsg: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: formName,
        contact: formContact || 'Anonim',
        text: formText,
        date: dateStr
      };

      const updated = [newMsg, ...messages];
      setMessages(updated);
      localStorage.setItem('qahramonjon_guestbook_v1', JSON.stringify(updated));

      setIsSending(false);
      setSendSuccess(true);
      setFormName('');
      setFormContact('');
      setFormText('');

      setTimeout(() => {
        setSendSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e902_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e902_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-cyan-400 tracking-wider uppercase mb-3 font-bold shadow-md"
          >
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Bog'lanish & Muloqot
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-slate-100 tracking-tight">
            Aloqa va <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400">Takliflar</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Mening loyihalarim yoki kelajakdagi startaplarim sizga yoqdimi? Men bilan quyidagi kanallar orqali bog'lanishingiz yoki jonli fikringizni takliflar devorida yozib qoldirishingiz mumkin. Men har doim yangi imkoniyatlarga ochiqman!
          </p>
        </div>

        {/* Outer Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Contact Bento Grid Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Telegram Card */}
            <a
              href="https://t.me/Sad1kov_7"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/5 duration-300 backdrop-blur-md block animate-fade-in"
            >
              <div className="absolute top-4 right-4 text-[9px] font-mono text-slate-500 group-hover:text-cyan-400 transition-colors uppercase tracking-widest font-bold">
                Direct Chat
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Send className="w-6 h-6 fill-cyan-400/10" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Telegram Profil</span>
                  <span className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    @Sad1kov_7
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-400">
                <span>Kliklang va to'g'ridan-to'g'ri yozing</span>
                <button
                  onClick={handleCopyTg}
                  className="p-1.5 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors flex items-center gap-1.5 font-mono text-[10px] cursor-pointer"
                  title="Copy Telegram Username"
                >
                  {copiedTg ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Nusxalandi
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Nusxalash
                    </>
                  )}
                </button>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href="https://instagram.com/sad1kov__7"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/5 duration-300 backdrop-blur-md block animate-fade-in"
            >
              <div className="absolute top-4 right-4 text-[9px] font-mono text-slate-500 group-hover:text-purple-400 transition-colors uppercase tracking-widest font-bold">
                Follow me
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-950/60 border border-purple-800/60 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Instagram Profil</span>
                  <span className="text-lg font-bold text-slate-100 group-hover:text-purple-400 transition-colors">
                    sad1kov__7
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-400">
                <span>Eng qiziqarli startap storislar</span>
                <span className="text-[10px] font-mono text-purple-400 font-semibold group-hover:underline">Ko'rish →</span>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href="tel:880060813"
              className="group relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-500/5 duration-300 backdrop-blur-md block animate-fade-in"
            >
              <div className="absolute top-4 right-4 text-[9px] font-mono text-slate-500 group-hover:text-emerald-400 transition-colors uppercase tracking-widest font-bold">
                Call Now
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-800/60 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Telefon Raqami</span>
                  <span className="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors font-mono">
                    88 006 08 13
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-400">
                <span>Qo'ng'iroq qilish uchun bosing</span>
                <button
                  onClick={handleCopyPhone}
                  className="p-1.5 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors flex items-center gap-1.5 font-mono text-[10px] cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Nusxalandi
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Nusxalash
                    </>
                  )}
                </button>
              </div>
            </a>

          </div>

          {/* Right Column: Interactive Guestbook Message Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-2xl backdrop-blur-md relative">
              
              <h3 className="font-display font-black text-slate-100 text-xl sm:text-2xl mb-1 flex items-center gap-2">
                Fikringizni <span className="text-cyan-400">Yozib Qoldiring</span>
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Fikr va takliflaringizni yozsangiz, ular darhol pastdagi "Jonli Fikrlar" devorida paydo bo'ladi!
              </p>

              <form onSubmit={handleSubmitMessage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-bold">
                      Ismingiz <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masalan: Dilshodbek"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:bg-slate-950 focus:border-cyan-500/60 text-sm font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-bold">
                      Telegram yoki Tel (Ixtiyoriy)
                    </label>
                    <input
                      type="text"
                      placeholder="Masalan: @dilshod_dev"
                      value={formContact}
                      onChange={(e) => setFormContact(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:bg-slate-950 focus:border-cyan-500/60 text-sm font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-bold">
                    Xabaringiz <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Qahramonjonga o'z fikringiz, tilaklaringiz yoki takliflaringizni yozing..."
                    value={formText}
                    onChange={(e) => setFormText(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:bg-slate-950 focus:border-cyan-500/60 text-sm font-sans resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] font-mono text-slate-500">
                    * Belgilangan maydonlarni to'ldirish shart
                  </span>

                  <button
                    type="submit"
                    disabled={isSending || !formName || !formText}
                    className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 disabled:from-slate-950/40 disabled:to-slate-950/20 disabled:text-slate-700 text-white disabled:border-slate-800 border border-transparent font-bold rounded-xl text-sm transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <Terminal className="w-4 h-4 animate-spin" /> Yozilmoqda...
                      </>
                    ) : (
                      <>
                        Xabarni Yuborish <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Success Notification Box */}
              <AnimatePresence>
                {sendSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="absolute inset-0 bg-[#080b11]/95 border border-emerald-500/30 rounded-2xl flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-950/60 border border-emerald-800/50 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h4 className="font-display font-black text-slate-100 text-lg tracking-wide uppercase">
                      Xabar Muvaffaqiyatli Qo'shildi!
                    </h4>
                    <p className="text-xs text-slate-300 mt-2 max-w-sm leading-relaxed">
                      "Fikr bildirganingiz uchun katta rahmat! Sizning fikringiz darhol pastdagi devorga qo'shildi va mening xotiramda abadiy saqlanib qoladi."
                    </p>
                    <span className="block text-[10px] font-mono text-emerald-400 mt-3 font-bold">
                      — Sadikov Qahramonjon
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

        {/* Live Guestbook / Message Wall */}
        <div className="border-t border-slate-800/80 pt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-display font-black text-slate-100 text-xl sm:text-2xl flex items-center gap-2">
                💬 Takliflar va Fikrlar <span className="text-cyan-400">Devori</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                Tashrif buyuruvchilar tomonidan yozilgan jonli fikrlar ro'yxati (jami: {messages.length} ta)
              </p>
            </div>
            
            <button
              onClick={() => {
                if(window.confirm("Fikrlar devorini tozalab, asliga qaytarishni xohlaysizmi?")) {
                  localStorage.removeItem('qahramonjon_guestbook_v1');
                  initializeDefaultMessages();
                }
              }}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 text-[10px] font-mono rounded-lg transition-all cursor-pointer"
            >
              Reset Wall
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/5 duration-300 backdrop-blur-md flex flex-col justify-between relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-slate-800 group-hover:bg-cyan-500/30 transition-colors" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-3 pl-1.5">
                      <div className="font-bold text-slate-100 text-sm tracking-wide">
                        {msg.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1 font-medium">
                        <Calendar className="w-3 h-3" />
                        {msg.date}
                      </div>
                    </div>
                    
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic pl-1.5 font-light">
                      "{msg.text}"
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between pl-1.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                      Aloqa:
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold">
                      {msg.contact}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
