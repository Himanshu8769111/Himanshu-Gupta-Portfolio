import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Code2, Layout, Database, Brain, Cloud, Search, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Programming Languages':
        return <Code2 className="w-4 h-4 text-cyan-400" />;
      case 'Frontend Development':
        return <Layout className="w-4 h-4 text-emerald-400" />;
      case 'Backend & Database':
        return <Database className="w-4 h-4 text-purple-400" />;
      case 'AI & Machine Learning':
        return <Brain className="w-4 h-4 text-amber-400" />;
      case 'Cloud & Tools':
        return <Cloud className="w-4 h-4 text-blue-400" />;
      default:
        return <Cpu className="w-4 h-4 text-cyan-400" />;
    }
  };

  const categoriesList = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    const skillsMatch = cat.skills.filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.description && s.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    return { ...cat, skills: skillsMatch };
  }).filter(
    (cat) =>
      (activeCategory === 'All' || cat.title === activeCategory) && cat.skills.length > 0
  );

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-violet-500/20 text-violet-400 text-[10px] font-mono uppercase tracking-widest mb-3 font-bold">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter">
            Tools & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-emerald-400 to-cyan-400">Tech Stack</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full mt-4" />
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 glass p-3 rounded-2xl border-white/10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-[10px] uppercase font-mono tracking-wider font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-white text-black font-bold shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
                data-cursor-hover
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Gemini, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="space-y-10">
          {filteredCategories.map((category) => (
            <div key={category.title} className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-200 font-mono uppercase tracking-wider border-b border-white/5 pb-2">
                {getCategoryIcon(category.title)}
                <span>{category.title}</span>
                <span className="text-[10px] text-gray-500 font-normal">({category.skills.length})</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 rounded-2xl glass border-white/5 hover:border-violet-500/30 transition-all group shadow-md flex flex-col justify-between"
                    data-cursor-hover
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-xs text-white group-hover:text-emerald-300 transition-colors uppercase tracking-wide">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {skill.level}%
                        </span>
                      </div>

                      {skill.description && (
                        <p className="text-xs text-gray-400 font-sans mb-3 line-clamp-2">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="h-1 w-full bg-white/5 rounded-full mt-2">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="text-center py-12 text-slate-500 font-mono text-xs">
              No skills match your search query "{searchQuery}".
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
