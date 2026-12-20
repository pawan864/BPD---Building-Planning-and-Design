import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

export const InteractiveBuildingBg = () => {
  const { isDark } = useTheme();
  const [pos, setPos] = useState({ x: 50, y: 50, nx: 0, ny: 0 });
  const targetRef = useRef({ x: 50, y: 50, nx: 0, ny: 0 });
  const currentRef = useRef({ x: 50, y: 50, nx: 0, ny: 0 });

  useEffect(() => {
    const onMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = (clientX / window.innerWidth) * 100;
      const y = (clientY / window.innerHeight) * 100;
      targetRef.current = {
        x,
        y,
        nx: (x - 50) / 50,
        ny: (y - 50) / 50,
      };
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });

    let rafId;
    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      cur.x += (tgt.x - cur.x) * 0.06;
      cur.y += (tgt.y - cur.y) * 0.06;
      cur.nx += (tgt.nx - cur.nx) * 0.06;
      cur.ny += (tgt.ny - cur.ny) * 0.06;
      setPos({ x: cur.x, y: cur.y, nx: cur.nx, ny: cur.ny });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 transition-colors duration-700 ${
        isDark ? 'bg-[#070B14]' : 'bg-[#EAE4D9]'
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Full-screen 3D parallax layer cross-fading between Day (Light) & Twilight (Dark) skyscrapers */}
      <div
        className="absolute -inset-8 will-change-transform"
        style={{
          transform: `translate3d(${-pos.nx * 24}px, ${-pos.ny * 18}px, 0) rotateY(${pos.nx * 2.2}deg) rotateX(${-pos.ny * 1.6}deg) scale(1.06)`,
        }}
      >
        {/* Light Mode: Futuristic Parametric Sky-Bridge & Plaza */}
        <img
          src="/images/login-bg-light-v2.jpg"
          alt=""
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 brightness-[1.0] contrast-[1.06] saturate-[1.08] ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
        />
        {/* Dark Mode: Midnight Twilight Curved Skyscrapers */}
        <img
          src="/images/login-bg.jpg"
          alt=""
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 brightness-[0.76] contrast-[1.08] ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Mode-aware atmospheric scrim (crystal clear in light mode) */}
      <div
        className={`absolute inset-0 transition-all duration-700 ${
          isDark
            ? 'bg-gradient-to-t from-[#06090F]/85 via-[#0B1220]/40 to-[#06090F]/72'
            : 'bg-gradient-to-t from-[#0F172A]/28 via-transparent to-[#0F172A]/10'
        }`}
      />

      {/* Interactive mouse-following luminous spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? `radial-gradient(520px circle at ${pos.x}% ${pos.y}%, rgba(223, 188, 135, 0.22), rgba(59, 130, 246, 0.08) 40%, transparent 72%)`
            : `radial-gradient(480px circle at ${pos.x}% ${pos.y}%, rgba(255, 255, 255, 0.16), rgba(37, 99, 235, 0.06) 40%, transparent 70%)`,
        }}
      />

      {/* Delicate architectural CAD drafting grid revealed softly near cursor */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(216,178,124,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,178,124,0.18) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(16,42,86,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,42,86,0.22) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, black, transparent 78%)`,
          WebkitMaskImage: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, black, transparent 78%)`,
        }}
      />

      {/* Subtle architectural corner framing ticks */}
      <div
        className={`hidden sm:block absolute bottom-6 left-6 w-8 h-8 border-b border-l transition-colors duration-500 ${
          isDark ? 'border-[#D8B27C]/45' : 'border-white/75 drop-shadow'
        }`}
      />
      <div
        className={`hidden sm:block absolute bottom-6 right-6 w-8 h-8 border-b border-r transition-colors duration-500 ${
          isDark ? 'border-[#D8B27C]/45' : 'border-white/75 drop-shadow'
        }`}
      />
    </div>
  );
};

export default InteractiveBuildingBg;
