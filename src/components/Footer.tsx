import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#050505] border-t border-white/5 py-12 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/5">
          
          {/* Brand & Quote */}
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-bold font-mono text-emerald-400 text-sm uppercase tracking-wider">Himanshu Gupta</span>
              <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">| CSE Student @ UIT RGPV</span>
            </div>
            <p className="text-xs text-gray-400 italic max-w-md font-sans">
              "{PERSONAL_INFO.quote}"
            </p>
          </div>

          {/* Quick Social Icons & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.quickInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl glass border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.quickInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl glass border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.quickInfo.email}`}
              className="p-2.5 rounded-xl glass border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors shadow-lg"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono uppercase tracking-wider text-gray-500 gap-4">
          <div>
            © {new Date().getFullYear()} Himanshu Gupta. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> React, WebGL & Gemini AI
          </div>
        </div>
      </div>
    </footer>
  );
};
