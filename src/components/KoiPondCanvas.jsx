import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Start x/y as fractions of viewport width and hero height; "roams" fish visit later sections
const FISH = [
  { x: 0.3, y: 0.15, size: 195, speed: 34, roams: false },
  { x: 0.04, y: 0.25, size: 145, speed: 26, roams: false },
  { x: 0.8, y: 0.75, size: 120, speed: 46, roams: true },
  { x: 0.2, y: 0.85, size: 90, speed: 38, roams: true },
];

export function KoiPondCanvas() {
  const root = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero = document.getElementById('home');
    const state = FISH.map((f, i) => ({ ...f, px: f.x * innerWidth, py: f.y * hero.offsetHeight, a: i % 2 ? 0.2 : Math.PI - 0.2 }));
    const step = (time, ms) => {
      const dt = Math.min(ms, 50) / 1000;
      const scale = Math.min(1, Math.max(0.5, innerWidth / 1440));
      const boxes = [...document.querySelectorAll('[data-koi-avoid]')].map((el) => el.getBoundingClientRect());
      const origin = root.current.getBoundingClientRect();
      state.forEach((f, i) => {
        const depth = f.roams ? hero.offsetHeight * (1 + 1.6 * Math.max(0, Math.sin(time * 0.07 + i * 3))) : hero.offsetHeight * 0.75;
        let turn = 0.5 * Math.sin(time * 0.31 + i * 5) + 0.3 * Math.sin(time * 0.83 + i);
        const toward = (x, y) => Math.sin(Math.atan2(y - f.py, x - f.px) - f.a);
        if (f.px < 60 || f.px > innerWidth - 60 || f.py < 60 || f.py > depth) turn = toward(innerWidth / 2, depth / 2) * 1.2;
        else if (f.roams && depth - f.py > hero.offsetHeight) turn += toward(f.px, depth) * 0.5;
        f.a += turn * dt;
        f.px += Math.cos(f.a) * f.speed * dt;
        f.py += Math.sin(f.a) * f.speed * dt;
        const el = root.current.children[i];
        const x = f.px + origin.left, y = f.py + origin.top;
        const overText = boxes.some((b) => x > b.left - 70 && x < b.right + 70 && y > b.top - 40 && y < b.bottom + 40);
        el.style.opacity = overText ? 0.12 : f.roams ? 0.75 : 1;
        const right = Math.cos(f.a) > 0;
        // The artwork faces left, so mirror it when heading right
        const tilt = Math.max(-0.45, Math.min(0.45, Math.atan(Math.tan(f.a)))) + 0.05 * Math.sin(time * 4 + i);
        el.style.width = `${f.size * scale}px`;
        el.style.transform = `translate3d(${f.px}px,${f.py}px,0) translate(-50%,-50%) rotate(${tilt}rad) scaleX(${right ? -1 : 1})`;
      });
    };
    gsap.ticker.add(step);
    return () => gsap.ticker.remove(step);
  }, []);
  return (
    <div ref={root} className="koi-layer" aria-hidden="true">
      {FISH.map((f, i) => <img key={i} src="/assets/koi-fish.svg" alt="" />)}
    </div>
  );
}
