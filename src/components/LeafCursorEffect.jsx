import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function LeafCursorEffect() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    // Disable cursor particle trail on touch-primary / mobile screens
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const leaves = [];
    const MAX_LEAVES = 28;
    const LEAF_COLORS = ['#6E4730', '#543522', '#875A3C', '#4A2F1E'];
    let lastSpawn = 0;

    const handleMouseMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn < 55) return; // Throttle to prevent performance overhead
      lastSpawn = now;

      if (leaves.length >= MAX_LEAVES) leaves.shift();

      leaves.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 0.45 + Math.random() * 0.75,
        size: 5 + Math.random() * 4.5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.06,
        alpha: 0.85,
        color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
        swaySeed: Math.random() * 10,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId;
    const render = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = leaves.length - 1; i >= 0; i--) {
        const leaf = leaves[i];
        leaf.x += leaf.vx + Math.sin(t * 0.003 + leaf.swaySeed) * 0.35;
        leaf.y += leaf.vy;
        leaf.rotation += leaf.vRot;
        leaf.alpha -= 0.011;

        if (leaf.alpha <= 0) {
          leaves.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rotation);
        ctx.globalAlpha = leaf.alpha;
        ctx.fillStyle = leaf.color;

        // Draw pointed autumn leaf silhouette
        ctx.beginPath();
        ctx.moveTo(0, -leaf.size);
        ctx.quadraticCurveTo(leaf.size * 0.75, 0, 0, leaf.size);
        ctx.quadraticCurveTo(-leaf.size * 0.75, 0, 0, -leaf.size);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 45,
      }}
    />
  );
}