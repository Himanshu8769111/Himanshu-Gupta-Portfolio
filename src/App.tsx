import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { AuroraBackground } from './components/AuroraBackground';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AskAiWidget } from './components/AskAiWidget';
import { ResumeModal } from './components/ResumeModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e7eb] selection:bg-emerald-400 selection:text-slate-950 font-sans relative">
      {/* 1. Page Boot Loader */}
      {loading ? (
        <PageLoader onComplete={() => setLoading(false)} />
      ) : (
        <>
          {/* 2. Custom Cursor */}
          <CustomCursor />

          {/* 3. Interactive WebGL Aurora & Particle Background */}
          <AuroraBackground />

          {/* 4. Top Navigation Bar */}
          <Navbar
            onOpenAiChat={() => setAiChatOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
          />

          {/* 5. Main Content Layout */}
          <main className="relative z-10">
            <HeroSection onOpenResume={() => setResumeOpen(true)} />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <AchievementsSection />
            <ContactSection />
          </main>

          {/* 6. Footer */}
          <Footer />

          {/* 7. Interactive Drawers / Modals */}
          <AskAiWidget isOpen={aiChatOpen} onClose={() => setAiChatOpen(false)} />
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </>
      )}
    </div>
  );
}
