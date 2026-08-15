import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Volume2, Sparkles, Terminal, Code2, Play, Activity, Bell, Flame, ShieldAlert, Cpu } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export default function AudioSynthesizer() {
  const [activeFrequency, setActiveFrequency] = useState<number | null>(null);
  const [playingMelody, setPlayingMelody] = useState<string | null>(null);

  const notes = [
    { name: 'DO (C4)', freq: 261.63, key: '1' },
    { name: 'RE (D4)', freq: 293.66, key: '2' },
    { name: 'MI (E4)', freq: 329.63, key: '3' },
    { name: 'FA (F4)', freq: 349.23, key: '4' },
    { name: 'SOL (G4)', freq: 392.00, key: '5' },
    { name: 'LYA (A4)', freq: 440.00, key: '6' },
    { name: 'SI (B4)', freq: 493.88, key: '7' },
    { name: 'DO (C5)', freq: 523.25, key: '8' },
  ];

  const handlePlayNote = (freq: number) => {
    setActiveFrequency(freq);
    audioEngine.playTone(freq, 250, 'square');
    setTimeout(() => setActiveFrequency(null), 250);
  };

  const handlePlayMario = () => {
    setPlayingMelody('mario');
    audioEngine.playMario();
    setTimeout(() => setPlayingMelody(null), 2200);
  };

  const handlePlayStarWars = () => {
    setPlayingMelody('starwars');
    audioEngine.playStarWars();
    setTimeout(() => setPlayingMelody(null), 3200);
  };

  const handlePlayFanfare = () => {
    setPlayingMelody('fanfare');
    audioEngine.playFanfare();
    setTimeout(() => setPlayingMelody(null), 1200);
  };

  const handlePlayAlarm = () => {
    setPlayingMelody('alarm');
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        audioEngine.playTone(i % 2 === 0 ? 1200 : 800, 150, 'sawtooth', 0.1);
      }, i * 160);
    }
    setTimeout(() => setPlayingMelody(null), 1200);
  };

  const handlePlayRelay = () => {
    setPlayingMelody('relay');
    audioEngine.playRelayClick();
    setTimeout(() => setPlayingMelody(null), 300);
  };

  const handlePlayFlame = () => {
    setPlayingMelody('flame');
    audioEngine.playFlameWhoosh();
    setTimeout(() => setPlayingMelody(null), 600);
  };

  return (
    <section id="buzzer-synth" className="py-20 relative overflow-hidden bg-[#101014] border-t border-[#22222e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1a1a24] border border-[#FFD700]/30 rounded-full text-xs font-mono text-[#FFD700] uppercase tracking-wider mb-3 shadow">
            <Music className="w-3.5 h-3.5" /> Arduino Piezo Buzzer & Tovush Sintezi
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight">
            Interaktiv <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-amber-300 to-yellow-500">Buzzer Pianino & SFX</span>
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Arduino platasidagi <code className="text-[#FFD700] font-mono bg-black/40 px-1.5 py-0.5 rounded">tone(pin, freq, duration)</code> funksiyasi va Web Audio API asosida ishlovchi real tovushlar generatori. Tugmalarni bosib mikrokontroller kuylarini va robot effektlarini tinglang!
          </p>
        </div>

        {/* Synthesizer Box Frame */}
        <div className="bg-[#15151c] border border-[#2b2b3a] rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl space-y-8">
          
          {/* Top Audio Oscilloscope Wave Visualizer */}
          <div className="bg-[#09090d] border border-[#222230] rounded-2xl p-4 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/30 flex items-center justify-center text-[#FFD700]">
                <Activity className={`w-5 h-5 ${activeFrequency || playingMelody ? 'animate-pulse' : ''}`} />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">PWM Audio Signal:</div>
                <div className="text-sm font-display font-bold text-white">
                  {activeFrequency ? `${activeFrequency.toFixed(1)} Hz (Square Wave)` : playingMelody ? `Ijro etilmoqda: ${playingMelody.toUpperCase()}` : 'Kutish rejimida (Idle)'}
                </div>
              </div>
            </div>

            {/* Visualizer bars */}
            <div className="flex items-end gap-1.5 h-10 px-2">
              {[40, 70, 30, 90, 50, 80, 60, 100, 45, 85, 35, 75].map((val, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    height: (activeFrequency || playingMelody) ? `${Math.max(15, Math.floor(val * Math.random()))}%` : '15%'
                  }}
                  transition={{ duration: 0.1 }}
                  className="w-1.5 bg-gradient-to-t from-[#FFD700] to-amber-400 rounded-full"
                />
              ))}
            </div>
          </div>

          {/* 1. Arduino Piezo Piano Keys */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-[#FFD700] uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5" /> 8-Nota Arduino Ton Klaviaturasi
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                8-bit PWM Signal
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {notes.map((note) => {
                const isActive = activeFrequency === note.freq;
                return (
                  <button
                    key={note.name}
                    onClick={() => handlePlayNote(note.freq)}
                    className={`py-6 px-2 rounded-2xl flex flex-col items-center justify-between transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#FFD700] text-black border-white shadow-xl shadow-[#FFD700]/30 scale-95'
                        : 'bg-[#1e1e28] hover:bg-[#282836] border-[#333344] text-white hover:border-[#FFD700]/50'
                    }`}
                  >
                    <span className="text-xs font-display font-black">{note.name.split(' ')[0]}</span>
                    <span className={`text-[10px] font-mono mt-2 ${isActive ? 'text-black font-bold' : 'text-slate-400'}`}>
                      {note.freq.toFixed(0)}Hz
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Preset Melodies & Robot SFX Buttons */}
          <div>
            <div className="text-xs font-mono font-bold text-[#FFD700] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Dasturlashtirilgan Kuylar & Robot Effektlari
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                onClick={handlePlayMario}
                disabled={playingMelody !== null}
                className="p-3.5 bg-[#1a1a24] hover:bg-[#242434] border border-[#2f2f42] hover:border-[#FFD700]/40 rounded-2xl text-left transition-all cursor-pointer group shadow"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-display font-bold text-white group-hover:text-[#FFD700]">🍄 Super Mario Theme</span>
                  <Play className="w-3.5 h-3.5 text-[#FFD700]" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">Piezo Buzzer 8-bit</span>
              </button>

              <button
                onClick={handlePlayStarWars}
                disabled={playingMelody !== null}
                className="p-3.5 bg-[#1a1a24] hover:bg-[#242434] border border-[#2f2f42] hover:border-[#FFD700]/40 rounded-2xl text-left transition-all cursor-pointer group shadow"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-display font-bold text-white group-hover:text-[#FFD700]">⚔️ Star Wars March</span>
                  <Play className="w-3.5 h-3.5 text-[#FFD700]" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">Imperial Fanfare</span>
              </button>

              <button
                onClick={handlePlayFanfare}
                disabled={playingMelody !== null}
                className="p-3.5 bg-[#1a1a24] hover:bg-[#242434] border border-[#2f2f42] hover:border-[#FFD700]/40 rounded-2xl text-left transition-all cursor-pointer group shadow"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-display font-bold text-white group-hover:text-[#FFD700]">🎺 G'alaba Fanfari</span>
                  <Play className="w-3.5 h-3.5 text-[#FFD700]" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">Robbit Victory Melody</span>
              </button>

              <button
                onClick={handlePlayAlarm}
                disabled={playingMelody !== null}
                className="p-3.5 bg-[#1a1a24] hover:bg-[#242434] border border-[#2f2f42] hover:border-red-500/40 rounded-2xl text-left transition-all cursor-pointer group shadow"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-display font-bold text-red-400 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> MQ-2 Sirena
                  </span>
                  <Play className="w-3.5 h-3.5 text-red-400" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">Gaz sizishi xavfi</span>
              </button>

              <button
                onClick={handlePlayRelay}
                disabled={playingMelody !== null}
                className="p-3.5 bg-[#1a1a24] hover:bg-[#242434] border border-[#2f2f42] hover:border-cyan-500/40 rounded-2xl text-left transition-all cursor-pointer group shadow"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-display font-bold text-cyan-400 flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" /> Rele Kliki
                  </span>
                  <Play className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">5V Mekanik rele</span>
              </button>

              <button
                onClick={handlePlayFlame}
                disabled={playingMelody !== null}
                className="p-3.5 bg-[#1a1a24] hover:bg-[#242434] border border-[#2f2f42] hover:border-amber-500/40 rounded-2xl text-left transition-all cursor-pointer group shadow"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-display font-bold text-amber-400 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" /> Olov Otihi
                  </span>
                  <Play className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">Flamethrower Whoosh</span>
              </button>
            </div>
          </div>

          {/* 3. Arduino C++ Tone Code Display */}
          <div className="p-4 bg-[#09090d] border border-[#242432] rounded-2xl font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between mb-2 text-[#FFD700] text-[11px] font-bold">
              <span className="flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5" /> Arduino C++ Tone Syntax:</span>
              <span className="text-slate-400">#include &lt;pitches.h&gt;</span>
            </div>
            <pre className="text-slate-400 leading-relaxed overflow-x-auto">
              <code>{`// Arduino Buzzer tone funksiyasi namunasi:
tone(BUZZER_PIN, ${activeFrequency ? activeFrequency.toFixed(0) : 440}, 250); // ${activeFrequency ? `${activeFrequency.toFixed(0)}Hz chastotada 250ms signal` : '440Hz (Note A4)'}
delay(250);
noTone(BUZZER_PIN); // Tovushni to'xtatish`}</code>
            </pre>
          </div>

        </div>

      </div>
    </section>
  );
}
