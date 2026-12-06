import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
}

// Global monotonic particle sequence counter to strictly guarantee 100% unique React keys
let particleSequenceCounter = 0;

export const ClickParticles: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    let animId: number;
    let lastTouchTime = 0;

    const colors = [
      '#22C55E', // emerald green (APC / cat eye color)
      '#4ADE80', // light emerald
      '#A3E635', // lime
      '#FAFAFA', // crisp white
      '#A3A3A3', // retro gray
      '#38BDF8', // cyan accent
      '#F472B6', // pink sparkle
      '#FBBF24', // golden star
    ];

    const spawnParticles = (clientX: number, clientY: number) => {
      const newBatch: Particle[] = [];
      const particleCount = 10 + Math.floor(Math.random() * 6);

      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.9;
        const speed = 2.5 + Math.random() * 4.5;
        newBatch.push({
          id: ++particleSequenceCounter,
          x: clientX,
          y: clientY,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() > 0.4 ? 4 : 3, // crisp retro pixel block
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.0, // initial upward burst
          alpha: 1
        });
      }

      setParticles(prev => [...prev.slice(-60), ...newBatch]);
    };

    const handleClick = (e: MouseEvent) => {
      // Debounce if touchstart just fired within 500ms
      if (Date.now() - lastTouchTime < 500) return;
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      spawnParticles(e.clientX, e.clientY);
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchTime = Date.now();
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.touches && e.touches[0]) {
        spawnParticles(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    const updateParticles = () => {
      setParticles(prev => {
        if (prev.length === 0) return prev;
        return prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.14, // gentle gravity
            alpha: p.alpha - 0.038
          }))
          .filter(p => p.alpha > 0);
      });
      animId = requestAnimationFrame(updateParticles);
    };

    animId = requestAnimationFrame(updateParticles);

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('touchstart', handleTouchStart);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden select-none">
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            opacity: p.alpha,
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 5px ${p.color}`,
            borderRadius: '1px' // pixelated square look
          }}
        />
      ))}
    </div>
  );
};
