import React, { useEffect, useRef } from 'react';

export const AuroraBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle constellation system
    const numParticles = Math.min(Math.floor((width * height) / 18000), 70);
    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.8 + 0.6,
      alpha: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.5 ? '#22d3ee' : '#10b981',
    }));

    // Mouse tracking with smooth lerp
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX / width;
      mouseRef.current.targetY = e.clientY / height;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let time = 0;

    const render = () => {
      time += 0.008;

      // Lerp mouse
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Deep Space Base
      ctx.fillStyle = '#050505'; // Ultra dark sleek black
      ctx.fillRect(0, 0, width, height);

      // 2. Animated Sleek Aurora Waves (Violet & Emerald)
      const gradient1 = ctx.createRadialGradient(
        width * (0.5 + Math.sin(time * 0.5) * 0.1),
        height * (0.0 + Math.cos(time * 0.4) * 0.1),
        50,
        width * 0.5,
        height * 0.2,
        width * 0.7
      );
      gradient1.addColorStop(0, 'rgba(76, 29, 149, 0.25)'); // Deep Violet (#4c1d95)
      gradient1.addColorStop(0.5, 'rgba(139, 92, 246, 0.12)'); // Violet 500
      gradient1.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        width * (0.1 + Math.cos(time * 0.6) * 0.1),
        height * (0.9 + Math.sin(time * 0.5) * 0.1),
        50,
        width * 0.2,
        height * 0.8,
        width * 0.6
      );
      gradient2.addColorStop(0, 'rgba(6, 78, 59, 0.22)'); // Deep Emerald (#064e3b)
      gradient2.addColorStop(0.5, 'rgba(16, 185, 129, 0.1)'); // Emerald 500
      gradient2.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // 3. Interactive Mouse Spotlight Glow
      const mouseX = mouseRef.current.x * width;
      const mouseY = mouseRef.current.y * height;

      const spotlight = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 380);
      spotlight.addColorStop(0, 'rgba(139, 92, 246, 0.12)'); // Violet glow
      spotlight.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)'); // Emerald glow
      spotlight.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = spotlight;
      ctx.fillRect(0, 0, width, height);

      // 4. Floating Particles Constellation
      ctx.lineWidth = 0.5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        // Connect nearby particles with cyber lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = '#22d3ee';
            ctx.globalAlpha = (1 - dist / 110) * 0.15;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Cyber Noise Grain Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/90 pointer-events-none" />
    </div>
  );
};
