import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, FileText, Mail, MapPin, Linkedin, Github, School, Award, Code2 } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES, PROJECTS, EXPERIENCES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const content = `HIMANSHU GUPTA
AI Developer | Full Stack Developer | Computer Science Engineer
Location: ${PERSONAL_INFO.quickInfo.location}
Email: ${PERSONAL_INFO.quickInfo.email}
GitHub: ${PERSONAL_INFO.quickInfo.github}
LinkedIn: ${PERSONAL_INFO.quickInfo.linkedin}

==================================================
EDUCATION
==================================================
Bachelor of Technology - Computer Science Engineering
University Institute of Technology (UIT), RGPV Shivpuri (2025 - 2029)

==================================================
TECHNICAL SKILLS
==================================================
Languages: C++, Java, Python, JavaScript, HTML5, CSS3
Frontend: React.js, Next.js, Tailwind CSS, Bootstrap, Framer Motion
Backend & DB: Node.js, Express.js, Firebase, MongoDB, MySQL
AI & Cloud: Google Gemini API, TensorFlow, Git, Vercel, VS Code

==================================================
KEY PROJECTS
==================================================
${PROJECTS.map((p) => `- ${p.title} (${p.techStack.join(', ')}):\n  ${p.description}`).join('\n\n')}

==================================================
HACKATHONS & LEADERSHIP
==================================================
National Level Hackathon Participant & Prototyper
Collaborated with cross-functional developer teams to build AI MVPs, implement Gemini API integrations, and prototype solutions under 24-48 hour hackathon timelines.
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Himanshu_Gupta_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="relative w-full max-w-4xl max-h-[90vh] glass border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto text-gray-100 font-sans"
          >
            {/* Header Toolbar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 print:hidden">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm text-white uppercase tracking-wider font-mono">Himanshu Gupta - Curriculum Vitae</h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadTxt}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Download (.txt)
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Sheet Container */}
            <div className="bg-black/60 p-6 sm:p-8 rounded-2xl border border-white/10 text-gray-200 font-sans space-y-6 print:bg-white print:text-slate-900 print:p-0">
              
              {/* Header */}
              <div className="border-b border-white/10 print:border-slate-300 pb-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tighter print:text-slate-900 mb-1">
                  Himanshu Gupta
                </h1>
                <p className="text-xs sm:text-sm font-mono text-emerald-400 print:text-blue-700 mb-3 uppercase tracking-wider">
                  AI Developer | Full Stack Developer | Computer Science Engineer
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400 print:text-slate-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {PERSONAL_INFO.quickInfo.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-emerald-400" /> {PERSONAL_INFO.quickInfo.email}
                  </span>
                  <a href={PERSONAL_INFO.quickInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-violet-400">
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </a>
                  <a href={PERSONAL_INFO.quickInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-violet-400">
                    <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-mono font-bold text-emerald-400 print:text-blue-800 uppercase tracking-wider mb-2 border-b border-white/10 pb-1">
                  Education
                </h2>
                <div className="flex justify-between items-start text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-white print:text-slate-900 block">
                      Bachelor of Technology - Computer Science Engineering
                    </span>
                    <span className="text-gray-400 print:text-slate-600 block text-xs">
                      University Institute of Technology (UIT), RGPV Shivpuri
                    </span>
                  </div>
                  <span className="font-mono text-gray-400 print:text-slate-600 text-xs">2025 - 2029</span>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-mono font-bold text-emerald-400 print:text-blue-800 uppercase tracking-wider mb-2 border-b border-white/10 pb-1">
                  Technical Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <strong className="text-white print:text-slate-900 font-mono">Languages: </strong>
                    <span className="text-gray-300 print:text-slate-700">C++, Java, Python, JavaScript, HTML5, CSS3</span>
                  </div>
                  <div>
                    <strong className="text-white print:text-slate-900 font-mono">Frontend: </strong>
                    <span className="text-gray-300 print:text-slate-700">React.js, Next.js, Tailwind CSS, Bootstrap, Framer Motion</span>
                  </div>
                  <div>
                    <strong className="text-white print:text-slate-900 font-mono">Backend & DB: </strong>
                    <span className="text-gray-300 print:text-slate-700">Node.js, Express.js, Firebase, MongoDB, MySQL</span>
                  </div>
                  <div>
                    <strong className="text-white print:text-slate-900 font-mono">AI & Cloud: </strong>
                    <span className="text-gray-300 print:text-slate-700">Google Gemini API, TensorFlow, Git, Vercel, VS Code</span>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-xs font-mono font-bold text-emerald-400 print:text-blue-800 uppercase tracking-wider mb-2 border-b border-white/10 pb-1">
                  Key Projects
                </h2>
                <div className="space-y-3 text-xs">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex justify-between font-bold text-white print:text-slate-900">
                        <span>{proj.title}</span>
                        <span className="font-mono text-violet-400 text-[10px]">{proj.techStack.join(' • ')}</span>
                      </div>
                      <p className="text-gray-400 print:text-slate-700 text-xs mt-0.5">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hackathons & Experience */}
              <div>
                <h2 className="text-xs font-mono font-bold text-emerald-400 print:text-blue-800 uppercase tracking-wider mb-2 border-b border-white/10 pb-1">
                  Hackathon & Leadership
                </h2>
                <div className="text-xs space-y-1">
                  <span className="font-bold text-white print:text-slate-900 block">
                    National Level Hackathon Participant & Prototyper
                  </span>
                  <p className="text-gray-400 print:text-slate-700 text-xs">
                    Collaborated with cross-functional developer teams to build AI MVPs, implement Gemini API integrations, and prototype solutions under 24-48 hour hackathon timelines.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
