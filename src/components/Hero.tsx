/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, ArrowRight, Sparkles, Database, Users, HelpCircle, UserPlus } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  onNavigate: (href: string) => void;
}

export default function Hero({ darkMode, onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 479, hours: 12, minutes: 30, seconds: 45 });

  // Countdown timer calculation to August 28, 2026
  useEffect(() => {
    const targetDate = new Date('2026-08-28T10:00:00+05:30'); // Indian Standard Time
    
    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // HTML5 Canvas animated network particle visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
    }> = [];

    const particleCount = Math.min(60, Math.floor(width / 25));
    const colors = darkMode 
      ? ['rgba(91, 164, 207, 0.5)', 'rgba(233, 118, 39, 0.4)', 'rgba(255, 255, 255, 0.15)']
      : ['rgba(91, 164, 207, 0.3)', 'rgba(233, 118, 39, 0.25)', 'rgba(11, 31, 51, 0.08)'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grids
      ctx.strokeStyle = darkMode ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw and connect particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Check distances and draw lines
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          const maxDist = 150;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (darkMode ? 0.12 : 0.08);
            ctx.strokeStyle = darkMode 
              ? `rgba(91, 164, 207, ${alpha})`
              : `rgba(11, 31, 51, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [darkMode]);

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-24 sm:pt-28 pb-16 overflow-hidden transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy text-white' : 'bg-gray-50 text-tableau-navy'
      }`}
    >
      {/* Dynamic Background Canvas */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 sm:w-96 h-72 sm:h-96 bg-tableau-blue/15 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-72 sm:w-96 h-72 sm:h-96 bg-accent-orange/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tagline / Organizer pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-6 border shadow-sm ${
                darkMode
                  ? 'bg-white/5 border-white/10 text-tableau-blue'
                  : 'bg-white border-gray-200 text-tableau-blue'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-orange animate-pulse" />
              <span>Organized by Bengaluru Tableau User Group</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-none mb-4"
            >
              <span className="block mb-1 text-gradient-primary">BTUG Conference</span>
              <span className="block text-3xl sm:text-5xl font-bold">2026</span>
            </motion.h1>

            {/* Bold Subheading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-lg sm:text-2xl font-sans font-semibold tracking-tight mb-6 max-w-xl ${
                darkMode ? 'text-gray-200' : 'text-gray-800'
              }`}
            >
              India's Community Conference for Tableau, Analytics & AI
            </motion.h2>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`text-sm sm:text-base mb-8 max-w-2xl leading-relaxed font-sans ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Join hundreds of data professionals, Tableau enthusiasts, analytics leaders, AI practitioners, students, and technology innovators for a full day of learning, networking, hands-on labs, and community collaboration. Let's design, build, and explore next-generation BI.
            </motion.p>

            {/* Location / Date Info Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className={`grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mb-8 p-4 rounded-xl border ${
                darkMode ? 'glass border-white/10 shadow-lg' : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-tableau-blue/10 flex items-center justify-center text-tableau-blue">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className={`text-[10px] font-mono tracking-wider uppercase ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Date</p>
                  <p className="text-xs font-bold font-sans">Aug 28, 2026</p>
                  <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>10:00 AM - 5:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent-orange/10 flex items-center justify-center text-accent-orange">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className={`text-[10px] font-mono tracking-wider uppercase ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Venue</p>
                  <p className="text-xs font-bold font-sans">ITC Gardenia</p>
                  <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Bengaluru, India</p>
                </div>
              </div>
            </motion.div>

            {/* Action buttons (Four required CTAs) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3 sm:gap-4 w-full"
            >
              {/* Register */}
              <button
                onClick={() => onNavigate('#attend')}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-tableau-blue to-[#4A8EB8] hover:from-tableau-blue hover:to-accent-orange text-white font-display font-bold text-sm tracking-wide shadow-lg shadow-tableau-blue/20 transition-all duration-300 cursor-pointer"
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Speaker */}
              <button
                onClick={() => onNavigate('#cfp')}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border font-sans font-medium text-xs sm:text-sm transition-all ${
                  darkMode
                    ? 'border-white/10 hover:border-white/20 text-white bg-white/5 hover:bg-white/10'
                    : 'border-gray-200 hover:border-gray-300 text-tableau-navy bg-white hover:bg-gray-50 shadow-sm'
                }`}
              >
                <Database className="w-4 h-4 text-tableau-blue" />
                <span>Become a Speaker</span>
              </button>

              {/* Sponsor */}
              <button
                onClick={() => onNavigate('#sponsors')}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border font-sans font-medium text-xs sm:text-sm transition-all ${
                  darkMode
                    ? 'border-white/10 hover:border-white/20 text-white bg-white/5 hover:bg-white/10'
                    : 'border-gray-200 hover:border-gray-300 text-tableau-navy bg-white hover:bg-gray-50 shadow-sm'
                }`}
              >
                <Users className="w-4 h-4 text-accent-orange" />
                <span>Sponsor Us</span>
              </button>

              {/* Volunteer */}
              <button
                onClick={() => onNavigate('#volunteer')}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border font-sans font-medium text-xs sm:text-sm transition-all ${
                  darkMode
                    ? 'border-emerald-500/20 hover:border-emerald-500/35 text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10'
                    : 'border-emerald-100 hover:border-emerald-200 text-emerald-700 bg-emerald-50/50 hover:bg-emerald-50 shadow-sm'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Volunteer</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Countdown Box & Interactive Mockup Dashboard */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            {/* Dynamic Countdown Display */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`p-6 rounded-2xl border mb-6 ${
                darkMode ? 'glass glow-blue border-white/10' : 'glass-panel-light shadow-lg'
              }`}
            >
              <h3 className={`text-xs font-mono tracking-widest uppercase mb-4 text-center ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                Conference Countdown
              </h3>
              
              <div className="grid grid-cols-4 gap-2.5">
                {[
                  { value: timeLeft.days, label: 'DAYS' },
                  { value: timeLeft.hours, label: 'HOURS' },
                  { value: timeLeft.minutes, label: 'MINUTES' },
                  { value: timeLeft.seconds, label: 'SECONDS' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border ${
                      darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-100/75 border-gray-200/50'
                    }`}
                  >
                    <span className="text-xl sm:text-2xl font-display font-extrabold text-gradient-primary tracking-tight">
                      {String(item.value).padStart(2, '0')}
                    </span>
                    <span className={`text-[8px] sm:text-[9px] font-mono mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Immersive Floating Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className={`p-4 rounded-2xl border relative overflow-hidden ${
                darkMode ? 'glass border-white/10 shadow-2xl glow-blue' : 'bg-white border-gray-200 shadow-xl'
              }`}
            >
              {/* Card Title */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-white/5 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  <span className={`text-[10px] font-mono ml-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    btug-performance-monitor.twbx
                  </span>
                </div>
                <div className="w-4 h-4 rounded-full bg-tableau-blue/25 animate-ping"></div>
              </div>

              {/* Mock dashboard viz contents */}
              <div className="space-y-3">
                
                {/* Micro Metric */}
                <div className="grid grid-cols-2 gap-3">
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
                    <p className={`text-[9px] font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>INTELLIGENCE INDEX</p>
                    <p className="text-lg font-bold font-display text-tableau-blue">98.4%</p>
                    <div className="w-full bg-gray-200 dark:bg-white/10 h-1 rounded-full overflow-hidden mt-1.5">
                      <div className="bg-tableau-blue h-full rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
                    <p className={`text-[9px] font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>AGENTFORCE TASKS/SEC</p>
                    <p className="text-lg font-bold font-display text-accent-orange">1,240</p>
                    <div className="w-full bg-gray-200 dark:bg-white/10 h-1 rounded-full overflow-hidden mt-1.5">
                      <div className="bg-accent-orange h-full rounded-full animate-pulse" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Simulated Chart Bars */}
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
                  <p className={`text-[9px] font-mono mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>ATTENDANCE FORECAST BY CLOUD ENGINE</p>
                  <div className="space-y-1.5">
                    {[
                      { track: 'Tableau Pulse', val: 95, color: '#5BA4CF' },
                      { track: 'Generative AI', val: 85, color: '#E97627' },
                      { track: 'Snowflake Core', val: 70, color: '#38bdf8' },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className={`text-[9px] font-sans w-18 truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{row.track}</span>
                        <div className="flex-1 h-3 bg-gray-150 dark:bg-black/20 rounded-md overflow-hidden relative">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${row.val}%` }}
                            transition={{ duration: 1.2, delay: 0.6 }}
                            className="h-full rounded-md"
                            style={{ backgroundColor: row.color }}
                          />
                        </div>
                        <span className="text-[9px] font-mono font-bold">{row.val}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
