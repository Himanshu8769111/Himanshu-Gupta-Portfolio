import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, ExternalLink, Github, Sparkles, X, CheckCircle2, BarChart3, Layers, Bot } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'AI / ML', 'Full Stack', 'Cloud & Research'];

  const filteredProjects = PROJECTS.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 relative z-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-emerald-500/20 text-emerald-400 text-[10px] font-mono uppercase tracking-widest mb-3 font-bold">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>03 // FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter">
            Innovations & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-emerald-400 to-cyan-400">Real-World MVPs</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-[10px] uppercase font-mono tracking-wider font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-white text-black font-bold shadow-lg'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/5'
              }`}
              data-cursor-hover
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative glass rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between border-white/5 hover:border-violet-500/30"
              data-cursor-hover
            >
              <div>
                {/* Project Thumbnail Image with Cyber Overlay */}
                <div className="relative h-56 w-full overflow-hidden bg-black">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full glass border-emerald-500/30 text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-400">
                    {project.category}
                  </div>

                  {/* Metrics Badge if available */}
                  {project.metrics && project.metrics[0] && (
                    <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full glass border-violet-500/40 text-[10px] font-mono font-bold text-violet-300 flex items-center gap-1.5 uppercase tracking-wider">
                      <BarChart3 className="w-3 h-3 text-violet-400" />
                      <span>{project.metrics[0].label}: {project.metrics[0].value}</span>
                    </div>
                  )}
                </div>

                {/* Project Body Info */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed font-sans">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[9px] uppercase font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-white/5 mt-4">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> View Case Study
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl glass border-white/10 text-gray-300 hover:text-white hover:border-violet-500/40 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 font-sans"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-block px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-3">
                {selectedProject.category}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h3>
              <p className="text-xs text-cyan-400 font-mono mb-6">{selectedProject.subtitle}</p>

              <div className="mb-6 rounded-2xl overflow-hidden border border-slate-800 max-h-60">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed mb-6">
                <h4 className="font-bold text-white font-mono text-xs text-cyan-300 uppercase tracking-wider">Overview</h4>
                <p>{selectedProject.fullDescription}</p>
              </div>

              {/* Key Features */}
              <div className="space-y-3 mb-6 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                <h4 className="font-bold text-white font-mono text-xs text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-emerald-400" /> Key Features
                </h4>
                <div className="space-y-2">
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="font-bold text-white font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">Tech Stack Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-xl bg-slate-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                  >
                    <Github className="w-4 h-4" /> View GitHub Repository
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
