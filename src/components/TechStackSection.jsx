import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { u } from '../utils/frame';
import { InkText } from './InkText';
import { HangingTalismans } from './HangingTalismans';

gsap.registerPlugin(ScrollTrigger);

const FLOWERS = [[-5, 305, 105], [10, 415, 80], [159, 262, 38], [619, 734, 66], [1435, 655, 105], [1440, 740, 85]];
const petals = Array.from({ length: 8 }, (_, i) => (
  <path key={i} d="M0 0L-17 -30L0 -50L17 -30Z" transform={`rotate(${i * 45})`} />
));

export function TechStackSection() {
  const root = useRef(null);
  const { heading, tools } = PORTFOLIO_CONFIG.techStack;
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%', once: true } });
      tl.fromTo('.branch-left', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 2.2, ease: 'sine.inOut' }, 0)
        .fromTo('.branch-right', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 2.2, ease: 'sine.inOut' }, 0.1)
        .from('.flower > g', { scale: 0, rotation: -60, svgOrigin: '0 0', stagger: 0.15, duration: 0.9, ease: 'power2.out' }, 1.2);
      // Tags appear only once both branches have finished growing (no branches on phones)
      const wait = matchMedia('(max-width: 700px)').matches ? 0 : 2.35;
      tl.fromTo('.talisman', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 0.08 }, wait);
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="techstack" ref={root} className="tools-section">
      <div className="tools-frame">
        <h2 className="tools-title"><InkText as="span">{heading}</InkText></h2>
        <img className="branch branch-left" src="/assets/branch-top.svg" alt="" style={{ left: u(-36), top: u(100), width: u(1929) }} />
        <img className="branch branch-right" src="/assets/branch-bottom.svg" alt="" style={{ left: u(-55), top: u(527), width: u(1543) }} />
        <svg className="flowers" viewBox="0 0 1440 1038" aria-hidden="true">
          {FLOWERS.map(([x, y, r]) => (
            <g key={`${x}-${y}`} className="flower" transform={`translate(${x} ${y}) scale(${r / 50})`}>
              <g>
                <g fill="#966047" stroke="#6f4333">{petals}</g>
                <g fill="#a9927c" stroke="#6f4333" transform="translate(8 2) scale(.45)">{petals}</g>
              </g>
            </g>
          ))}
        </svg>
        <HangingTalismans items={tools} />
      </div>
    </section>
  );
}
