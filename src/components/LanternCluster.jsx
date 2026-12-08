import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { u } from '../utils/frame';

// [asset, x, y, width, anchoredRight]
const LANTERNS = [
  ['faded', -73, -2, 259], ['faded', 295, -87, 259], ['main', 47, -85, 381],
  ['faded', 1204, -123, 231, true], ['small', 1304, -41, 231, true],
];

export function LanternCluster() {
  const root = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...root.current.children];
    // Two incommensurate waves plus a slow gust, so the motion never visibly loops
    const sway = (t) => els.forEach((el, i) => {
      const gust = 0.6 + 0.4 * Math.sin(t * 0.23 + i) * Math.sin(t * 0.11);
      const a = gust * (1.9 * Math.sin(t * (0.9 + i * 0.07) + i * 2) + 0.7 * Math.sin(t * 1.73 + i));
      el.style.transform = `rotate(${a}deg)`;
    });
    gsap.ticker.add(sway);
    return () => gsap.ticker.remove(sway);
  }, []);
  return (
    <div ref={root} className="lanterns" aria-hidden="true">
      {LANTERNS.map(([name, x, y, width, right], i) => (
        <img key={i} src={`/assets/lantern-${name}.svg`} alt=""
          style={{ top: u(y), width: u(width), ...(right ? { right: u(1440 - x - width) } : { left: u(x) }) }} />
      ))}
    </div>
  );
}
