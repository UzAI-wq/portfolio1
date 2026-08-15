import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, Flame, Shield, Swords, RotateCcw, Volume2, VolumeX, 
  Trophy, Sparkles, Zap, Play, ChevronRight, Award, Crosshair
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface RobotState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  hp: number;
  maxHp: number;
  radius: number;
  color: string;
  type: 'sumo' | 'football' | 'robowar' | 'ai_enemy';
  score: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
  size: number;
}

export default function BattleArenaGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedHero, setSelectedHero] = useState<'sumo' | 'football' | 'robowar'>('robowar');
  const [score, setScore] = useState(0);
  const [wins, setWins] = useState(0);
  const [combo, setCombo] = useState(0);
  const [specialCooldown, setSpecialCooldown] = useState(0);
  const [isSpecialActive, setIsSpecialActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [gameResult, setGameResult] = useState<'win' | 'loss' | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  // Keyboard keys tracker
  const keysRef = useRef<{ [key: string]: boolean }>({});
  
  // Game loop state refs
  const gameStateRef = useRef<{
    player: RobotState;
    enemy: RobotState;
    particles: Particle[];
    ringRadius: number;
    centerX: number;
    centerY: number;
    bladeAngle: number;
    specialActive: boolean;
  }>({
    player: { x: 200, y: 300, vx: 0, vy: 0, angle: 0, hp: 100, maxHp: 100, radius: 26, color: '#FFD700', type: 'robowar', score: 0 },
    enemy: { x: 500, y: 300, vx: 0, vy: 0, angle: Math.PI, hp: 100, maxHp: 100, radius: 26, color: '#EF4444', type: 'ai_enemy', score: 0 },
    particles: [],
    ringRadius: 210,
    centerX: 350,
    centerY: 300,
    bladeAngle: 0,
    specialActive: false
  });

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioEngine.setMuted(nextMuted);
  };

  const startBattle = (hero: 'sumo' | 'football' | 'robowar') => {
    setSelectedHero(hero);
    setIsPlaying(true);
    setGameOver(false);
    setGameResult(null);
    setCombo(0);
    setSpecialCooldown(0);
    setIsSpecialActive(false);

    const centerX = 350;
    const centerY = 280;

    gameStateRef.current = {
      player: {
        x: centerX - 120,
        y: centerY,
        vx: 0,
        vy: 0,
        angle: 0,
        hp: 100,
        maxHp: 100,
        radius: hero === 'sumo' ? 30 : 26,
        color: '#FFD700',
        type: hero,
        score: 0
      },
      enemy: {
        x: centerX + 120,
        y: centerY,
        vx: 0,
        vy: 0,
        angle: Math.PI,
        hp: 100,
        maxHp: 100,
        radius: 28,
        color: '#EF4444',
        type: 'ai_enemy',
        score: 0
      },
      particles: [],
      ringRadius: 210,
      centerX,
      centerY,
      bladeAngle: 0,
      specialActive: false
    };

    audioEngine.playTone(440, 150, 'sawtooth');
  };

  // Handle User Input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        triggerSpecialMove();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [specialCooldown, isPlaying]);

  const triggerSpecialMove = () => {
    if (specialCooldown > 0 || !isPlaying) return;
    setIsSpecialActive(true);
    gameStateRef.current.specialActive = true;
    setSpecialCooldown(100);

    if (selectedHero === 'robowar') {
      audioEngine.playFlameWhoosh();
    } else if (selectedHero === 'football') {
      audioEngine.playKick();
      // Dash player forward
      const p = gameStateRef.current.player;
      p.vx += Math.cos(p.angle) * 16;
      p.vy += Math.sin(p.angle) * 16;
    } else {
      audioEngine.playMetalHit();
      // Sumo Super Push
      const p = gameStateRef.current.player;
      p.vx += Math.cos(p.angle) * 12;
      p.vy += Math.sin(p.angle) * 12;
    }

    setTimeout(() => {
      setIsSpecialActive(false);
      gameStateRef.current.specialActive = false;
    }, 1200);
  };

  // Cooldown countdown
  useEffect(() => {
    if (specialCooldown > 0) {
      const timer = setInterval(() => {
        setSpecialCooldown((prev) => Math.max(0, prev - 5));
      }, 100);
      return () => clearInterval(timer);
    }
  }, [specialCooldown]);

  // Main Canvas Physics & Render Loop
  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const spawnParticles = (x: number, y: number, color: string, count: number = 10, speed: number = 4) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const v = Math.random() * speed + 1;
        gameStateRef.current.particles.push({
          x,
          y,
          vx: Math.cos(angle) * v,
          vy: Math.sin(angle) * v,
          color,
          life: 1,
          maxLife: 20 + Math.random() * 20,
          size: Math.random() * 4 + 2
        });
      }
    };

    const updateAndDraw = () => {
      if (!ctx || !canvas) return;

      const { player, enemy, ringRadius, centerX, centerY } = gameStateRef.current;

      // 1. Clear background
      ctx.fillStyle = '#0a0a0c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Draw Battle Dojo Ring
      ctx.save();
      // Outer shadow
      ctx.beginPath();
      ctx.arc(centerX, centerY, ringRadius + 6, 0, Math.PI * 2);
      ctx.fillStyle = '#1c1c22';
      ctx.fill();

      // Dojo Surface
      ctx.beginPath();
      ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#15151a';
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#2d2d38';
      ctx.stroke();

      // Sumo White Border Margin
      ctx.beginPath();
      ctx.arc(centerX, centerY, ringRadius - 8, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Center Robbit Emblem
      ctx.beginPath();
      ctx.arc(centerX, centerY, 45, 0, Math.PI * 2);
      ctx.fillStyle = '#1e1e26';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFD700';
      ctx.stroke();

      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ROBBIT ARENA', centerX, centerY + 3);
      ctx.restore();

      if (isPlaying && !gameOver) {
        // 3. Player Movement Controls
        const speed = player.type === 'football' ? 0.7 : player.type === 'sumo' ? 0.5 : 0.6;
        const turnSpeed = 0.08;

        if (keysRef.current['arrowleft'] || keysRef.current['a']) {
          player.angle -= turnSpeed;
        }
        if (keysRef.current['arrowright'] || keysRef.current['d']) {
          player.angle += turnSpeed;
        }
        if (keysRef.current['arrowup'] || keysRef.current['w']) {
          player.vx += Math.cos(player.angle) * speed;
          player.vy += Math.sin(player.angle) * speed;
        }
        if (keysRef.current['arrowdown'] || keysRef.current['s']) {
          player.vx -= Math.cos(player.angle) * (speed * 0.5);
          player.vy -= Math.sin(player.angle) * (speed * 0.5);
        }

        // Apply friction
        player.vx *= 0.94;
        player.vy *= 0.94;
        player.x += player.vx;
        player.y += player.vy;

        // 4. AI Enemy Intelligence Logic
        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const targetAngle = Math.atan2(dy, dx);
        
        // Rotate towards player smoothly
        const angleDiff = targetAngle - enemy.angle;
        enemy.angle += Math.sin(angleDiff) * 0.06;

        // AI attacks when aligned
        const aiSpeed = 0.42;
        enemy.vx += Math.cos(enemy.angle) * aiSpeed;
        enemy.vy += Math.sin(enemy.angle) * aiSpeed;
        enemy.vx *= 0.94;
        enemy.vy *= 0.94;
        enemy.x += enemy.vx;
        enemy.y += enemy.vy;

        // 5. Collision Physics Between Player & Enemy
        const dist = Math.hypot(enemy.x - player.x, enemy.y - player.y);
        const minDist = player.radius + enemy.radius;

        if (dist < minDist) {
          const overlap = minDist - dist;
          const nx = (enemy.x - player.x) / dist;
          const ny = (enemy.y - player.y) / dist;

          // Push apart
          player.x -= nx * overlap * 0.5;
          player.y -= ny * overlap * 0.5;
          enemy.x += nx * overlap * 0.5;
          enemy.y += ny * overlap * 0.5;

          // Calculate Impact velocity
          const impact = Math.hypot(player.vx - enemy.vx, player.vy - enemy.vy);
          const pushForce = player.type === 'sumo' ? 4.5 : 3.0;

          if (gameStateRef.current.specialActive && player.type === 'robowar') {
            // Weapon / Fire strike!
            enemy.hp -= 15;
            enemy.vx += nx * 8;
            enemy.vy += ny * 8;
            spawnParticles((player.x + enemy.x) / 2, (player.y + enemy.y) / 2, '#F59E0B', 18, 7);
            audioEngine.playMetalHit();
            setCombo(c => c + 1);
            setScore(s => s + 150);
          } else {
            // Normal bump
            enemy.hp -= Math.max(2, Math.round(impact * 2));
            player.hp -= Math.max(1, Math.round(impact * 1.2));
            enemy.vx += nx * pushForce;
            enemy.vy += ny * pushForce;
            player.vx -= nx * (pushForce * 0.7);
            player.vy -= ny * (pushForce * 0.7);
            spawnParticles((player.x + enemy.x) / 2, (player.y + enemy.y) / 2, '#FFD700', 8, 4);
            audioEngine.playMetalHit();
          }
        }

        // 6. Ring Out (Victory / Defeat detection)
        const playerDistFromCenter = Math.hypot(player.x - centerX, player.y - centerY);
        const enemyDistFromCenter = Math.hypot(enemy.x - centerX, enemy.y - centerY);

        // If Enemy pushed out of Ring or HP = 0 -> VICTORY!
        if (enemyDistFromCenter > ringRadius || enemy.hp <= 0) {
          spawnParticles(enemy.x, enemy.y, '#EF4444', 35, 9);
          audioEngine.playFanfare();
          setScore(s => s + 1000 + combo * 100);
          setWins(w => w + 1);
          setGameOver(true);
          setGameResult('win');
        }

        // If Player pushed out of Ring or HP = 0 -> DEFEAT!
        if (playerDistFromCenter > ringRadius || player.hp <= 0) {
          spawnParticles(player.x, player.y, '#FFD700', 30, 8);
          audioEngine.playTone(150, 400, 'sawtooth');
          setGameOver(true);
          setGameResult('loss');
        }

        // Update spinning blade angle for Robowar
        gameStateRef.current.bladeAngle += 0.35;
      }

      // 7. Render Particles
      for (let i = gameStateRef.current.particles.length - 1; i >= 0; i--) {
        const p = gameStateRef.current.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.life++;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.size * (1 - p.life / p.maxLife)), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.fill();
        ctx.restore();

        if (p.life >= p.maxLife) {
          gameStateRef.current.particles.splice(i, 1);
        }
      }

      // 8. Draw Player Robot
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(player.angle);

      // Special visual aura
      if (gameStateRef.current.specialActive) {
        ctx.beginPath();
        ctx.arc(0, 0, player.radius + 12, 0, Math.PI * 2);
        ctx.strokeStyle = player.type === 'robowar' ? 'rgba(239, 68, 68, 0.7)' : 'rgba(255, 215, 0, 0.7)';
        ctx.lineWidth = 4;
        ctx.stroke();

        if (player.type === 'robowar') {
          // Flame Jet
          ctx.beginPath();
          ctx.moveTo(player.radius, -8);
          ctx.lineTo(player.radius + 35 + Math.random() * 15, 0);
          ctx.lineTo(player.radius, 8);
          ctx.fillStyle = Math.random() > 0.5 ? '#F59E0B' : '#EF4444';
          ctx.fill();
        }
      }

      // Robot Body
      ctx.beginPath();
      ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#1c1c1c';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#FFD700';
      ctx.stroke();

      // Front Scoop / Weapon
      if (player.type === 'sumo') {
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(player.radius - 4, -player.radius * 0.7, 8, player.radius * 1.4);
      } else if (player.type === 'robowar') {
        // Spinning Steel Disk
        ctx.save();
        ctx.translate(player.radius - 2, 0);
        ctx.rotate(gameStateRef.current.bladeAngle);
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(-3, -16, 6, 32);
        ctx.fillRect(-16, -3, 32, 6);
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#FFD700';
        ctx.fill();
        ctx.restore();
      } else {
        // Football Kicker Foot
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(player.radius - 2, -8, 6, 16);
      }

      // Robot Direction indicator / Eyes
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.arc(8, -7, 3, 0, Math.PI * 2);
      ctx.arc(8, 7, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // 9. Draw AI Enemy Robot
      ctx.save();
      ctx.translate(enemy.x, enemy.y);
      ctx.rotate(enemy.angle);

      ctx.beginPath();
      ctx.arc(0, 0, enemy.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#261214';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#EF4444';
      ctx.stroke();

      // Enemy Spikes
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(enemy.radius, -10);
      ctx.lineTo(enemy.radius + 12, 0);
      ctx.lineTo(enemy.radius, 10);
      ctx.fill();

      // Enemy Eyes
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(6, -6, 3.5, 0, Math.PI * 2);
      ctx.arc(6, 6, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // 10. Draw Floating HP Bars
      const drawHealthBar = (x: number, y: number, hp: number, maxHp: number, color: string, label: string) => {
        const barW = 50;
        const barH = 5;
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(x - barW / 2, y - 42, barW, barH);
        ctx.fillStyle = color;
        ctx.fillRect(x - barW / 2, y - 42, Math.max(0, (hp / maxHp) * barW), barH);
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.strokeRect(x - barW / 2, y - 42, barW, barH);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, x, y - 46);
      };

      drawHealthBar(player.x, player.y, player.hp, player.maxHp, '#FFD700', 'SAD1KOV');
      drawHealthBar(enemy.x, enemy.y, enemy.hp, enemy.maxHp, '#EF4444', 'AI RIVAL');

      animId = requestAnimationFrame(updateAndDraw);
    };

    animId = requestAnimationFrame(updateAndDraw);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, gameOver, combo, selectedHero]);

  // Touch Virtual Joystick Controls for Mobile
  const handleMobileControl = (direction: 'up' | 'down' | 'left' | 'right', isPressed: boolean) => {
    if (direction === 'up') keysRef.current['w'] = isPressed;
    if (direction === 'down') keysRef.current['s'] = isPressed;
    if (direction === 'left') keysRef.current['a'] = isPressed;
    if (direction === 'right') keysRef.current['d'] = isPressed;
  };

  return (
    <section id="battle-arena" className="py-20 relative overflow-hidden bg-[#0d0d10] border-y border-[#262630]">
      {/* Visual background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1a1a24] border border-[#FFD700]/40 rounded-full text-xs font-mono text-[#FFD700] uppercase tracking-wider mb-3 shadow-lg">
            <Gamepad2 className="w-3.5 h-3.5" /> Interaktiv Robotlar Jangi Mini-O'yini
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight">
            Robo-Arena <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-amber-300 to-yellow-500">2D Battlegrounds</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Qahramonjonning haqiqiy robotlarini ringda boshqaring! Raqib AI robotini ringdan surib chiqaring yoki maxsus qurollar bilan g'alaba qozoning.
          </p>
        </div>

        {/* Game Container Frame */}
        <div className="bg-[#14141a] border border-[#2b2b38] rounded-3xl overflow-hidden shadow-2xl relative max-w-4xl mx-auto">
          
          {/* Top Arcade Bar */}
          <div className="px-6 py-3 bg-[#0d0d12] border-b border-[#262633] flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#FFD700]" />
                <span className="text-xs font-mono text-slate-300">G'alabalar:</span>
                <span className="text-sm font-bold font-mono text-[#FFD700]">{wins}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono text-slate-300">Ochko:</span>
                <span className="text-sm font-bold font-mono text-white">{score}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleSound}
                className="p-2 rounded-xl bg-[#1e1e28] hover:bg-[#2a2a38] text-slate-300 hover:text-white border border-[#333344] transition-colors cursor-pointer"
                title={isMuted ? "Ovozni yoqish" : "Ovozni o'chirish"}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className="relative flex items-center justify-center p-2 sm:p-6 bg-[#08080c] min-h-[380px] sm:min-h-[480px]">
            <canvas
              ref={canvasRef}
              width={700}
              height={560}
              className="w-full max-w-[700px] h-auto rounded-2xl border border-[#22222e] shadow-2xl bg-[#0a0a0f]"
            />

            {/* Overlays / Robot Selector Screen before play */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="max-w-md w-full space-y-6"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFD700] to-amber-600 flex items-center justify-center mx-auto shadow-xl shadow-[#FFD700]/20 text-black">
                    <Swords className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-display font-black text-white">Robotingizni Tanlang!</h3>
                    <p className="text-slate-300 text-xs mt-1">
                      Klaviatura <span className="text-[#FFD700] font-mono font-bold">W, A, S, D</span> yoki <span className="text-[#FFD700] font-mono font-bold">Strelkalar</span> bilan harakatlaning. <span className="text-[#FFD700] font-mono font-bold">Space (Probel)</span> bilan qurolni ishlating!
                    </p>
                  </div>

                  {/* 3 Robot Cards Selector */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'robowar' as const, name: 'Robowar', icon: Flame, desc: '8000RPM Disk + Olov' },
                      { id: 'sumo' as const, name: 'RoboSumo', icon: Shield, desc: 'Og\'ir Zirh & Surish' },
                      { id: 'football' as const, name: 'Robofutbol', icon: Zap, desc: 'Tezkor Dash & Kick' }
                    ].map((bot) => {
                      const Icon = bot.icon;
                      const isSelected = selectedHero === bot.id;
                      return (
                        <button
                          key={bot.id}
                          onClick={() => setSelectedHero(bot.id)}
                          className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#FFD700]/15 border-[#FFD700] text-white shadow-lg shadow-[#FFD700]/10 scale-105' 
                              : 'bg-[#181820] border-[#2b2b38] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-[#FFD700]' : 'text-slate-400'}`} />
                          <div className="font-display font-bold text-xs">{bot.name}</div>
                          <div className="text-[9px] font-mono text-slate-400 leading-tight">{bot.desc}</div>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => startBattle(selectedHero)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FFD700] via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-500 text-black font-display font-black text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FFD700]/25 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Play className="w-4 h-4 fill-black" /> Jangni Boshlash (Fight!)
                  </button>
                </motion.div>
              </div>
            )}

            {/* Game Over Popup */}
            {gameOver && (
              <div className="absolute inset-0 bg-black/85 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center z-30">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="max-w-sm w-full space-y-4"
                >
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-2xl ${
                    gameResult === 'win' 
                      ? 'bg-gradient-to-br from-emerald-400 to-teal-600 text-black shadow-emerald-500/30' 
                      : 'bg-gradient-to-br from-red-500 to-rose-700 text-white shadow-rose-500/30'
                  }`}>
                    {gameResult === 'win' ? <Trophy className="w-10 h-10" /> : <RotateCcw className="w-10 h-10" />}
                  </div>

                  <h3 className="text-3xl font-display font-black text-white">
                    {gameResult === 'win' ? "G'ALABA! (VICTORY)" : "MAG'LUBIYAT (DEFEAT)"}
                  </h3>

                  <p className="text-slate-300 text-xs font-mono">
                    {gameResult === 'win' 
                      ? `Ajoyib taktika! Raqib ringdan chiqarib yuborildi. +1000 Ball qo'shildi!` 
                      : "Robot ringdan chiqib ketdi. Yana bir bor urinib ko'ring!"}
                  </p>

                  <div className="p-3 bg-[#181822] rounded-xl border border-[#2b2b3a] flex justify-around font-mono text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Ochko</span>
                      <span className="font-bold text-[#FFD700] text-sm">{score}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">G'alabalar</span>
                      <span className="font-bold text-emerald-400 text-sm">{wins}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => startBattle(selectedHero)}
                    className="w-full py-3 rounded-xl bg-[#FFD700] hover:bg-amber-400 text-black font-display font-black text-sm uppercase transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Qaytadan Jang Qilish
                  </button>
                </motion.div>
              </div>
            )}
          </div>

          {/* Bottom Interactive Controls (Keyboard Guide + Mobile D-Pad) */}
          <div className="p-4 sm:p-6 bg-[#0f0f14] border-t border-[#22222e] flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Keyboard Guide */}
            <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-1">
                <kbd className="px-2 py-1 bg-[#1e1e28] border border-[#333344] rounded text-[11px] font-bold text-[#FFD700]">W</kbd>
                <kbd className="px-2 py-1 bg-[#1e1e28] border border-[#333344] rounded text-[11px] font-bold text-[#FFD700]">A</kbd>
                <kbd className="px-2 py-1 bg-[#1e1e28] border border-[#333344] rounded text-[11px] font-bold text-[#FFD700]">S</kbd>
                <kbd className="px-2 py-1 bg-[#1e1e28] border border-[#333344] rounded text-[11px] font-bold text-[#FFD700]">D</kbd>
                <span className="text-slate-400 ml-1">Harakat</span>
              </div>
              <span className="text-slate-600">|</span>
              <div className="flex items-center gap-1">
                <kbd className="px-3 py-1 bg-[#1e1e28] border border-[#333344] rounded text-[11px] font-bold text-amber-400">Space</kbd>
                <span className="text-slate-400 ml-1">Maxsus Qurol</span>
              </div>
            </div>

            {/* Special Action Button */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={triggerSpecialMove}
                disabled={!isPlaying || specialCooldown > 0}
                className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-display font-black text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  specialCooldown === 0 && isPlaying
                    ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-lg shadow-red-500/20 animate-pulse'
                    : 'bg-[#1e1e28] text-slate-500 border border-[#333344]'
                }`}
              >
                <Flame className="w-4 h-4" />
                {specialCooldown === 0 ? "MAXSUS QUROL (ATTACK!)" : `Kutish: ${Math.ceil(specialCooldown / 10)}%`}
              </button>
            </div>

            {/* Mobile Virtual D-Pad Touch Controls */}
            <div className="flex sm:hidden items-center justify-between w-full pt-2 border-t border-[#22222e]">
              <div className="grid grid-cols-3 gap-1">
                <div />
                <button
                  onMouseDown={() => handleMobileControl('up', true)}
                  onMouseUp={() => handleMobileControl('up', false)}
                  onTouchStart={() => handleMobileControl('up', true)}
                  onTouchEnd={() => handleMobileControl('up', false)}
                  className="w-10 h-10 bg-[#1e1e28] border border-[#333] active:bg-[#FFD700] active:text-black rounded-lg text-white font-bold flex items-center justify-center"
                >
                  ▲
                </button>
                <div />
                <button
                  onMouseDown={() => handleMobileControl('left', true)}
                  onMouseUp={() => handleMobileControl('left', false)}
                  onTouchStart={() => handleMobileControl('left', true)}
                  onTouchEnd={() => handleMobileControl('left', false)}
                  className="w-10 h-10 bg-[#1e1e28] border border-[#333] active:bg-[#FFD700] active:text-black rounded-lg text-white font-bold flex items-center justify-center"
                >
                  ◀
                </button>
                <button
                  onMouseDown={() => handleMobileControl('down', true)}
                  onMouseUp={() => handleMobileControl('down', false)}
                  onTouchStart={() => handleMobileControl('down', true)}
                  onTouchEnd={() => handleMobileControl('down', false)}
                  className="w-10 h-10 bg-[#1e1e28] border border-[#333] active:bg-[#FFD700] active:text-black rounded-lg text-white font-bold flex items-center justify-center"
                >
                  ▼
                </button>
                <button
                  onMouseDown={() => handleMobileControl('right', true)}
                  onMouseUp={() => handleMobileControl('right', false)}
                  onTouchStart={() => handleMobileControl('right', true)}
                  onTouchEnd={() => handleMobileControl('right', false)}
                  className="w-10 h-10 bg-[#1e1e28] border border-[#333] active:bg-[#FFD700] active:text-black rounded-lg text-white font-bold flex items-center justify-center"
                >
                  ▶
                </button>
              </div>

              <button
                onClick={triggerSpecialMove}
                disabled={!isPlaying || specialCooldown > 0}
                className="w-20 h-20 bg-red-600 active:bg-red-500 rounded-full font-bold text-white text-xs flex flex-col items-center justify-center shadow-lg"
              >
                <Flame className="w-6 h-6" />
                FIRE!
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
