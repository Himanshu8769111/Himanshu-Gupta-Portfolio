import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Sparkles } from 'lucide-react';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    'INIT_SYSTEM_CORE v2.4...',
    'LOADING_WEBGL_LIQUID_SMUDGE_SHADER...',
    'INITIALIZING_GEMINI_AI_PIPELINE...',
    'MOUNTING_HIMANSHU_GUPTA_PORTFOLIO...',
    'SYSTEM_READY. WELCOME!'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 12) + 4;
        if (next > 25 && logIndex < 1) setLogIndex(1);
        if (next > 50 && logIndex < 2) setLogIndex(2);
        if (next > 75 && logIndex < 3) setLogIndex(3);
        if (next >= 98 && logIndex < 4) setLogIndex(4);
        return Math.min(next, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, [logIndex, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-100 font-mono px-4"
      >
        {/* Background Subtle Cyber Glow */}
        <div className="absolute w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative w-full max-w-md p-6 rounded-2xl bg-slate-900/80 border border-cyan-500/30 backdrop-blur-xl shadow-2xl shadow-cyan-950/60">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs text-cyan-400">
            <span className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
              SYSTEM_BOOT_SEQUENCE
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" /> 60 FPS
            </span>
          </div>

          <div className="my-8 text-center">
            <h1 className="text-2xl font-bold font-sans tracking-tight text-white mb-1 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-spin" /> Himanshu Gupta
            </h1>
            <p className="text-xs text-cyan-300/80 font-mono">Portfolio Engine Loading</p>
            
            <div className="mt-6 text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 tracking-tighter">
              {progress}%
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden p-0.5 border border-cyan-500/20 mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-emerald-400 to-purple-500 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)]"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Terminal Log Line */}
          <div className="h-6 text-[11px] text-emerald-400/90 font-mono flex items-center gap-2 overflow-hidden">
            <span className="text-cyan-500">&gt;</span>
            <motion.span
              key={logIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {logs[logIndex]}
            </motion.span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
