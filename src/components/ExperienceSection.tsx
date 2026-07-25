import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Trophy, Zap, CheckCircle2, Users, Flame } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative z-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-emerald-500/20 text-emerald-400 text-[10px] font-mono uppercase tracking-widest mb-3 font-bold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>04 // EXPERIENCE TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter">
            Hackathons & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">Collaboration</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full mt-4" />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-emerald-500 to-cyan-500 opacity-40 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative flex flex-col sm:flex-row items-center group"
              >
                {/* Timeline Center Node Badge */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#050505] border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)] z-20 hidden sm:flex">
                  <Trophy className="w-4 h-4" />
                </div>

                {/* Card Container */}
                <div className="w-full sm:w-full glass rounded-2xl p-6 sm:p-8 shadow-2xl transition-all border-white/5 hover:border-violet-500/30">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-white/10 pb-4">
                    <div>
                      <span className="px-3 py-1 rounded-full glass border-emerald-500/30 text-emerald-300 text-[10px] font-mono uppercase tracking-wider font-bold inline-block mb-2">
                        {exp.type}
                      </span>
                      <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-mono text-violet-400 uppercase tracking-wider">{exp.organization}</p>
                    </div>

                    <div className="px-3.5 py-1.5 rounded-xl glass border-white/10 text-xs font-mono text-gray-300 self-start sm:self-auto uppercase tracking-wider">
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
                    {exp.description}
                  </p>

                  {/* Focused On Chips */}
                  <div className="mb-6">
                    <span className="text-[10px] font-mono text-gray-400 block mb-2 uppercase tracking-wider">Core Focus Areas:</span>
                    <div className="flex flex-wrap gap-2">
                      {exp.focusedOn.map((focus) => (
                        <span
                          key={focus}
                          className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/90 text-[10px] font-mono flex items-center gap-1.5 uppercase tracking-wider"
                        >
                          <Zap className="w-3 h-3 text-emerald-400" /> {focus}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    {exp.highlights.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
