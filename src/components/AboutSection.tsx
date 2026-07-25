import React from 'react';
import { motion } from 'motion/react';
import { User, MapPin, GraduationCap, School, Heart, Mail, Sparkles, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const { quickInfo, aboutExtended } = PERSONAL_INFO;

  return (
    <section id="about" className="py-24 relative z-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-violet-500/20 text-violet-400 text-[10px] font-mono uppercase tracking-widest mb-3 font-bold">
            <User className="w-3.5 h-3.5" />
            <span>01 // ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter">
            Transforming Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">Impactful Code</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main About Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 glass rounded-2xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">Hello, I'm Himanshu Gupta</h3>
                <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider">CS Engineering Student @ UIT RGPV Shivpuri</p>
              </div>
            </div>

            <div className="text-gray-300 space-y-4 text-sm sm:text-base leading-relaxed font-sans">
              <p>
                Hello! I'm Himanshu Gupta, a Computer Science Engineering student at <strong className="text-white">UIT RGPV, Shivpuri</strong> with a strong focus on Artificial Intelligence, Machine Learning, Full Stack Development, and Cloud Infrastructure.
              </p>
              <p>
                I enjoy transforming complex ideas into real-world applications that solve meaningful problems. From AI-powered healthcare solutions to environmental sustainability platforms and satellite image processing, I build tools combining innovation with practical impact.
              </p>
              <p>
                I actively participate in national hackathons, coding competitions, technical challenges, and open-source communities where I collaborate with teams to build rapid prototypes under tight deadlines.
              </p>
            </div>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
              {[
                'AI & Generative ML Solutions',
                'Scalable Full Stack Web Apps',
                'Hackathon & Rapid Prototyping',
                'Cloud Architecture & Integration'
              ].map((value, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-mono text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Info Sidebar Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass rounded-2xl p-6 relative border-violet-500/20">
              <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-3 uppercase tracking-wider font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Quick Bio & Info</span>
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Full Name</span>
                    <span className="font-semibold text-gray-200">{quickInfo.name}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Location</span>
                    <span className="font-semibold text-gray-200">{quickInfo.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <School className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">College</span>
                    <span className="font-semibold text-gray-200">{quickInfo.college}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Degree</span>
                    <span className="font-semibold text-gray-200">{quickInfo.degree}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Email</span>
                    <a href={`mailto:${quickInfo.email}`} className="font-semibold text-emerald-400 hover:underline">
                      {quickInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Interests Chips */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <span className="text-[10px] font-mono text-gray-400 block mb-3 flex items-center gap-1.5 uppercase tracking-wider font-semibold">
                  <Heart className="w-3.5 h-3.5 text-pink-400" /> Focus Areas
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickInfo.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/90 text-[10px] font-mono uppercase tracking-wider"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
