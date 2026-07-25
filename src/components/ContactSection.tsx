import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, Linkedin, Github, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger mailto link to direct the email to himanshu8769111@gmail.com
    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:${PERSONAL_INFO.quickInfo.email}?subject=${subject}&body=${body}`;
    
    window.location.href = mailtoUrl;

    setSubmitted(true);

    // Confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22d3ee', '#10b981', '#a855f7'],
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-violet-500/20 text-violet-400 text-[10px] font-mono uppercase tracking-widest mb-3 font-bold">
            <Mail className="w-3.5 h-3.5" />
            <span>06 // GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tighter">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">Extraordinary</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass rounded-2xl p-6 sm:p-8 border-white/5">
              <h3 className="text-sm font-bold text-white mb-6 border-b border-white/10 pb-4 uppercase tracking-wider font-mono">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block mb-0.5 uppercase tracking-wider">Direct Email</span>
                    <a href={`mailto:${PERSONAL_INFO.quickInfo.email}`} className="text-xs font-bold text-white hover:text-emerald-300 transition-colors">
                      {PERSONAL_INFO.quickInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block mb-0.5 uppercase tracking-wider">Location</span>
                    <span className="text-xs font-bold text-white">
                      {PERSONAL_INFO.quickInfo.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-violet-400">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block mb-0.5 uppercase tracking-wider">LinkedIn Profile</span>
                    <a
                      href={PERSONAL_INFO.quickInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-emerald-400 hover:underline"
                    >
                      linkedin.com/in/himanshu-gupta
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-violet-400">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block mb-0.5 uppercase tracking-wider">GitHub Repositories</span>
                    <a
                      href={PERSONAL_INFO.quickInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-emerald-400 hover:underline"
                    >
                      github.com/Himanshu8769111
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 glass rounded-2xl p-6 sm:p-8 border-white/5">
            <h3 className="text-lg font-bold text-white mb-1 tracking-tight">Send a Message</h3>
            <p className="text-xs text-gray-400 font-sans mb-6">
              Have a project idea, hackathon invitation, or opportunity? Drop me a line below!
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-emerald-300 font-mono">
                  Thank you for reaching out, Himanshu Gupta will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-100 placeholder-gray-600 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase tracking-wider">Your Email</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-100 placeholder-gray-600 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project, offer, or hackathon team..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-100 placeholder-gray-600 focus:outline-none focus:border-violet-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 transition-all hover:bg-gray-200"
                  data-cursor-hover
                >
                  <Send className="w-3.5 h-3.5" /> Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
