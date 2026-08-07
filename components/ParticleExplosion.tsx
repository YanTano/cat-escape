import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  vRot: number;
  type: 'circle' | 'star' | 'sparkle' | 'ring';
  gravity: number;
  drag: number;
}

interface ParticleExplosionProps {
  triggerKey: number | string | null;
}

const COLORS = [
  '#38bdf8', // Cyan
  '#c084fc', // Purple
  '#fbbf24', // Gold
  '#f472b6', // Hot Pink
  '#4ade80', // Green
  '#60a5fa', // Blue
  '#ffffff', // Bright White
  '#f59e0b', // Amber
];

export const ParticleExplosion: React.FC<ParticleExplosionProps> = ({ triggerKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (triggerKey === null || triggerKey === 0 || !triggerKey) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const centerX = width / 2;
    const centerY = height / 2;

    const particles: Particle[] = [];
    const particleCount = 140;

    // Spawn shockwave ring first
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: centerX,
        y: centerY,
        vx: 0,
        vy: 0,
        size: 10 + i * 15,
        color: i === 0 ? '#38bdf8' : i === 1 ? '#c084fc' : '#fbbf24',
        alpha: 0.9,
        decay: 0.02 - i * 0.003,
        rotation: 0,
        vRot: 0,
        type: 'ring',
        gravity: 0,
        drag: 1,
      });
    }

    // Spawn 140 explosive particles
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 18 + 4; // speed range 4 to 22
      const types: Particle['type'][] = ['circle', 'star', 'sparkle'];
      const pType = types[Math.floor(Math.random() * types.length)];

      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 8 + 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.008,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        type: pType,
        gravity: 0.15 + Math.random() * 0.1,
        drag: 0.96 + Math.random() * 0.02,
      });
    }

    const drawStar = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      spikes: number,
      outerRadius: number,
      innerRadius: number
    ) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      context.beginPath();
      context.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        context.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        context.lineTo(x, y);
        rot += step;
      }
      context.lineTo(cx, cy - outerRadius);
      context.closePath();
      context.fill();
    };

    const drawSparkle = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      size: number
    ) => {
      context.beginPath();
      context.moveTo(cx, cy - size);
      context.quadraticCurveTo(cx, cy, cx + size, cy);
      context.quadraticCurveTo(cx, cy, cx, cy + size);
      context.quadraticCurveTo(cx, cy, cx - size, cy);
      context.quadraticCurveTo(cx, cy, cx, cy - size);
      context.closePath();
      context.fill();
    };

    let animationRunning = true;

    const render = () => {
      if (!animationRunning) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let aliveCount = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.alpha <= 0) continue;

        aliveCount++;

        // Update physics
        if (p.type === 'ring') {
          p.size += 8;
          p.alpha -= p.decay;
        } else {
          p.vx *= p.drag;
          p.vy *= p.drag;
          p.vy += p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vRot;
          p.alpha -= p.decay;
        }

        if (p.alpha <= 0) {
          p.alpha = 0;
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        if (p.type === 'ring') {
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (p.type === 'star') {
            drawStar(ctx, 0, 0, 5, p.size, p.size / 2);
          } else if (p.type === 'sparkle') {
            drawSparkle(ctx, 0, 0, p.size * 1.2);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      if (aliveCount > 0) {
        animFrameRef.current = requestAnimationFrame(render);
      } else {
        animationRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();

    return () => {
      animationRunning = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
    />
  );
};

export default ParticleExplosion;
