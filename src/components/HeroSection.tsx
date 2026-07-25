import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Code2, Sparkles, FolderGit2, Download, Send, Terminal, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LiquidHeroImage } from './LiquidHeroImage';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = PERSONAL_INFO.roles;

  // Typewriter effect logic
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const updateSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, updateSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Sleek Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold tracking-widest mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span>Available for Collaboration • CSE @ UIT RGPV</span>
            </div>

            {/* Main Title Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-none">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-emerald-400 to-cyan-400 inline-block">
                Himanshu Gupta
              </span>
            </h1>

            {/* Animated Typing Role Badge */}
            <div className="h-12 flex items-center mb-6">
              <span className="text-lg sm:text-xl font-mono text-gray-300 font-medium flex items-center gap-2">
                <span className="text-violet-400 font-mono">&gt;</span>
                <span className="text-emerald-300">{displayText}</span>
                <span className="w-2 h-5 bg-emerald-400 inline-block animate-pulse" />
              </span>
            </div>

            {/* Subtitle Bio Paragraph */}
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8 max-w-2xl font-sans">
              Computer Science Engineering student crafting intelligent digital experiences with{' '}
              <strong className="text-emerald-300 font-semibold">Artificial Intelligence</strong>,{' '}
              <strong className="text-violet-300 font-semibold">Full Stack Architecture</strong>, and modern cloud infrastructure.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-emerald-400 transition-colors rounded-xl shadow-xl"
                data-cursor-hover
              >
                <FolderGit2 className="w-4 h-4" />
                <span>View Projects</span>
              </a>

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 glass border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 hover:border-emerald-500/30 transition-all rounded-xl shadow-lg cursor-pointer active:scale-95"
                data-cursor-hover
                aria-label="View and download Himanshu's Resume"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 py-3.5 glass border-violet-500/30 text-violet-300 font-bold text-xs uppercase tracking-widest hover:bg-violet-500/10 transition-colors rounded-xl shadow-lg"
                data-cursor-hover
              >
                <Send className="w-4 h-4 text-violet-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Stats Badges */}
            <div className="mt-12 grid grid-cols-3 gap-4 pt-8 border-t border-white/5 w-full max-w-xl">
              <div>
                <div className="text-2xl font-bold font-mono text-emerald-400">10+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-violet-400">5+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Hackathons</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-cyan-400">20+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Technologies</div>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Image Container with WebGL Liquid Cursor Smudge */}
          <motion.div
            data-hero-image
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Floating Tech Chips around image */}
            <div className="absolute -top-4 -left-4 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs font-mono shadow-xl backdrop-blur-md animate-bounce">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>API</span>
            </div>

            <div className="absolute -bottom-4 -right-4 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-emerald-500/30 text-emerald-300 text-xs font-mono shadow-xl backdrop-blur-md">
              <Code2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Full Stack & AI</span>
            </div>

            <div className="absolute top-1/2 -right-8 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-purple-500/30 text-purple-300 text-xs font-mono shadow-xl backdrop-blur-md">
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span>C++ & ML</span>
            </div>

            {/* Hero Image Component */}
            <LiquidHeroImage imageSrc={PERSONAL_INFO.heroImage} />
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Scroll Down</span>
        <a href="#about" className="p-2 rounded-full bg-slate-900/80 border border-slate-800 text-cyan-400 animate-bounce">
          <ArrowDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
