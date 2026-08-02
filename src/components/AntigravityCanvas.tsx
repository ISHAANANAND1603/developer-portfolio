import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Orbit, Compass, Zap } from 'lucide-react';

interface AntigravityCanvasProps {
  darkMode: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  opacity: number;
  char?: string;
  type: 'glyph' | 'dot' | 'ring' | 'accent';
  color: string;
  rotation: number;
  rotSpeed: number;
}

const GLYPHS = ['{ }', '< />', 'fn()', '01', '=>', 'React', 'TS', 'Node', 'Δ', 'λ', '✦', '0', '1'];

export const AntigravityCanvas: React.FC<AntigravityCanvasProps> = ({ darkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [antigravityEnabled, setAntigravityEnabled] = useState(true);
  const [antiGravityMode, setAntiGravityMode] = useState<'gentle' | 'hyper'>('gentle');
  const [hudVisible, setHudVisible] = useState(true);

  const mouseRef = useRef<{ x: number; y: number; active: boolean; radius: number }>({
    x: -1000,
    y: -1000,
    active: false,
    radius: 180,
  });

  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const particleCount = Math.floor(Math.min(width, 1400) / 18);
      const newParticles: Particle[] = [];

      for (let i = 0; i < particleCount; i++) {
        const isAccent = Math.random() < 0.22;
        const isGlyph = Math.random() < 0.45;
        const isRing = Math.random() < 0.15;

        const size = isGlyph ? Math.random() * 6 + 10 : Math.random() * 3 + 2;
        const char = isGlyph ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : undefined;

        // Anti-gravity: vertical speed is negative (floating UP)
        const baseVy = -(Math.random() * 0.6 + 0.2);
        const baseVx = (Math.random() - 0.5) * 0.4;

        const accentColors = [darkMode ? '#58A6FF' : '#0969DA'];
        let color = accentColors[0];
        if (!isAccent) {
          color = darkMode ? 'rgba(240, 246, 252, 0.25)' : 'rgba(36, 41, 47, 0.25)';
        }

        newParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          baseVx,
          baseVy,
          vx: baseVx,
          vy: baseVy,
          opacity: Math.random() * 0.25 + 0.1,
          char,
          type: isAccent ? 'accent' : isGlyph ? 'glyph' : isRing ? 'ring' : 'dot',
          color,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
        });
      }

      particlesRef.current = newParticles;
    };

    initParticles();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      scrollVelocity = delta * 0.15;

      // Apply scroll impulse to particles
      particlesRef.current.forEach((p) => {
        p.vy -= scrollVelocity * 0.08;
        p.vx += (Math.random() - 0.5) * Math.abs(scrollVelocity) * 0.05;
      });
    };

    const handleClick = (e: MouseEvent) => {
      // Repel explosion on click
      const cx = e.clientX;
      const cy = e.clientY;
      particlesRef.current.forEach((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 280) {
          const force = ((280 - dist) / 280) * 8;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force;
          p.vy += Math.sin(angle) * force;
        }
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const speedMultiplier = antiGravityMode === 'hyper' ? 2.2 : 1.0;

      particlesRef.current.forEach((p) => {
        if (antigravityEnabled) {
          // Antigravity upward movement
          p.x += p.vx * speedMultiplier;
          p.y += p.vy * speedMultiplier;

          // Smooth damping back to base floating velocity
          p.vx += (p.baseVx - p.vx) * 0.03;
          p.vy += (p.baseVy - p.vy) * 0.03;

          // Mouse physics repulsion (zero-g magnetic field)
          if (mouseRef.current.active) {
            const dx = p.x - mouseRef.current.x;
            const dy = p.y - mouseRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = mouseRef.current.radius;

            if (dist < radius && dist > 0) {
              const force = (1 - dist / radius) * 2.5;
              const angle = Math.atan2(dy, dx);
              p.vx += Math.cos(angle) * force * 0.4;
              p.vy += Math.sin(angle) * force * 0.4 - 0.15; // Extra float upward when mouse passes!
            }
          }

          // Screen wrapping for infinite floating
          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          p.rotation += p.rotSpeed;
        }

        // Draw Particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === 'glyph' && p.char) {
          ctx.font = `600 ${p.size}px monospace`;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.fillText(p.char, -p.size / 2, p.size / 3);
        } else if (p.type === 'accent') {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'ring') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.globalAlpha = p.opacity;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 1.8, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = darkMode ? 'rgba(255, 255, 255, 0.3)' : 'rgba(15, 23, 42, 0.3)';
          ctx.globalAlpha = p.opacity;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      // Connect nearby particles with subtle anti-gravity laser grid lines
      const maxDistance = 110;
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.08;
            ctx.strokeStyle = darkMode ? `rgba(88, 166, 255, ${alpha})` : `rgba(9, 105, 218, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [darkMode, antigravityEnabled, antiGravityMode]);

  return (
    <>
      {/* Antigravity Background Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      />

      {/* Floating Antigravity Interactive HUD Badge */}
      {hudVisible && (
        <div className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 backdrop-blur-xl border p-1.5 pr-3 rounded-full shadow-xl transition-colors animate-fade-in ${
          darkMode ? 'bg-[#161B22]/90 border-[#30363D] text-[#F0F6FC]' : 'bg-[#F6F8FA]/90 border-[#D0D7DE] text-[#24292F]'
        }`}>
          <button
            onClick={() => setAntigravityEnabled(!antigravityEnabled)}
            className={`p-2 rounded-full transition-all flex items-center justify-center ${
              antigravityEnabled 
                ? darkMode ? 'bg-[#58A6FF] text-[#0D1117]' : 'bg-[#0969DA] text-white' 
                : darkMode ? 'bg-[#30363D] text-[#8B949E]' : 'bg-[#D0D7DE] text-[#57606A]'
            }`}
            title="Toggle Anti-Gravity Floating Physics"
          >
            <Orbit className={`w-4 h-4 ${antigravityEnabled ? 'animate-spin-slow' : ''}`} />
          </button>

          <div className="flex flex-col text-left pr-1">
            <span className={`text-[9px] font-black uppercase tracking-widest ${
              darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
            }`}>
              Anti-Gravity Physics
            </span>
            <span className="text-[11px] font-bold flex items-center gap-1">
              {antigravityEnabled ? (
                <>
                  <span className={`w-1.5 h-1.5 rounded-full ${darkMode ? 'bg-[#58A6FF]' : 'bg-[#0969DA]'} animate-ping`} />
                  <span>Zero-G Active</span>
                </>
              ) : (
                <span className={darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'}>Paused</span>
              )}
            </span>
          </div>

          {antigravityEnabled && (
            <button
              onClick={() => setAntiGravityMode(antiGravityMode === 'gentle' ? 'hyper' : 'gentle')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${
                darkMode
                  ? 'bg-[#0D1117] text-[#58A6FF] border-[#30363D] hover:border-[#58A6FF]'
                  : 'bg-[#FFFFFF] text-[#0969DA] border-[#D0D7DE] hover:border-[#0969DA]'
              }`}
            >
              {antiGravityMode === 'hyper' ? 'Hyper Float' : 'Float Mode'}
            </button>
          )}

          <button
            onClick={() => setHudVisible(false)}
            className={`text-xs pl-1 ${darkMode ? 'text-[#8B949E] hover:text-[#F0F6FC]' : 'text-[#57606A] hover:text-[#24292F]'}`}
            title="Minimize HUD"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
};
