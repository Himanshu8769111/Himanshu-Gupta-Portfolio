import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Sparkles, FolderGit2, Cpu, Code, GitBranch, Zap, Bot, Globe, Cloud, GitPullRequest, Terminal, CheckCircle2 } from 'lucide-react';
import { STATS, CERTIFICATIONS, WORKING_ON } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'FolderGit2': return <FolderGit2 className="w-6 h-6 text-cyan-400" />;
      case 'Trophy': return <Trophy className="w-6 h-6 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'Code': return <Code className="w-6 h-6 text-purple-400" />;
      case 'GitBranch': return <GitBranch className="w-6 h-6 text-blue-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-pink-400" />;
      case 'Bot': return <Bot className="w-5 h-5 text-cyan-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-emerald-400" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-blue-400" />;
      case 'GitPullRequest': return <GitPullRequest className="w-5 h-5 text-purple-400" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-amber-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-pink-400" />;
      default: return <Award className="w-6 h-6 text-cyan-400" />;
    }
  };

  const achievementsList = [
    'Participated in multiple national-level hackathons.',
    'Built AI-powered real-world applications combining Gemini API & React.',
    'Experienced with Google AI technologies, Google AI Studio & Cloud.',
    'Active learner in Full Stack Development & Competitive C++ Programming.',
    'Passionate about solving real-world challenges using AI & Machine Learning.'
  ];

  return (
    <section id="achievements" className="py-24 relative z-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* SECTION 1: STATS COUNTER */}
        <div>
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-violet-500/20 text-violet-400 text-[10px] font-mono uppercase tracking-widest mb-3 font-bold">
              <Trophy className="w-3.5 h-3.5" />
              <span>05 // PORTFOLIO STATS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter">
              Numbers That <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">Speak</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-5 glass rounded-2xl border-white/5 hover:border-violet-500/30 text-center group shadow-lg flex flex-col justify-between"
              >
                <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform">
                  {getIcon(stat.iconName)}
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-white mb-1 group-hover:text-emerald-300 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 font-sans mb-1">{stat.label}</div>
                  {stat.sublabel && (
                    <div className="text-[9px] text-gray-500 font-mono line-clamp-1 uppercase tracking-widest">{stat.sublabel}</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 2: ACHIEVEMENTS & CERTIFICATIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Key Achievements */}
          <div className="lg:col-span-5 glass rounded-2xl p-6 sm:p-8 border-white/5">
            <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4 uppercase tracking-wider font-mono">
              <Trophy className="w-4 h-4 text-emerald-400" /> Key Achievements
            </h3>

            <div className="space-y-3">
              {achievementsList.map((ach, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-gray-300 font-sans leading-relaxed">{ach}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7 glass rounded-2xl p-6 sm:p-8 border-white/5">
            <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4 uppercase tracking-wider font-mono">
              <Award className="w-4 h-4 text-violet-400" /> Certifications & Credentials
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold text-black uppercase tracking-wider bg-gradient-to-r ${cert.badgeColor}`}>
                        {cert.category}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">{cert.date}</span>
                    </div>
                    <h4 className="font-bold text-xs text-white mb-1 tracking-tight">{cert.title}</h4>
                    <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* SECTION 3: WHAT I'M WORKING ON SPOTLIGHT */}
        <div>
          <div className="flex flex-col items-center text-center mb-12">
            <h3 className="text-2xl font-bold text-white tracking-tighter flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" /> What I'm Working On
            </h3>
            <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-widest">Continuous learning & active endeavors</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKING_ON.map((item) => (
              <div
                key={item.title}
                className="p-5 glass rounded-2xl border-white/5 hover:border-emerald-500/30 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    {getIcon(item.icon)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full glass border-emerald-500/30 text-emerald-300 text-[9px] font-mono uppercase tracking-wider">
                    {item.status}
                  </span>
                </div>
                <h4 className="font-bold text-xs text-white mb-1 uppercase tracking-wider">{item.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
