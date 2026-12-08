import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { u } from '../utils/frame';

const { Engine, Bodies, Body, Composite, Constraint } = Matter;
const HALF_TILE = 105; // design pixels
const WIND = 0.00005; // idle sway strength
const BUMP = 3; // hover impulse; raise for a bigger swing

export function HangingTalismans({ items }) {
  const list = useRef(null);
  const bodies = useRef([]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const engine = Engine.create();
    bodies.current = items.map((item, i) => {
      const length = item.y - item.ay;
      const anchor = { x: i * 500, y: 0 };
      const body = Bodies.circle(anchor.x, length, 20, { frictionAir: 0.025, collisionFilter: { group: -1 } });
      Composite.add(engine.world, [body, Constraint.create({ pointA: anchor, bodyB: body, length, stiffness: 1 })]);
      return body;
    });
    let frame, last = performance.now(), acc = 0, visible = false;
    const tick = (now) => {
      acc += Math.min(now - last, 50);
      last = now;
      for (; acc >= 1000 / 60; acc -= 1000 / 60) {
        const t = now / 1000;
        const gust = 0.65 + 0.35 * Math.sin(t * 0.23);
        bodies.current.forEach((b, i) => {
          const breeze = Math.sin(t * 0.9 - i * 0.7) + 0.4 * Math.sin(t * 1.7 + i * 2.3);
          Body.applyForce(b, b.position, { x: b.mass * WIND * gust * breeze, y: 0 });
        });
        Engine.update(engine, 1000 / 60);
      }
      bodies.current.forEach((b, i) => {
        const angle = Math.atan2(i * 500 - b.position.x, b.position.y);
        list.current.children[i].style.setProperty('--swing', `${angle}rad`);
      });
      if (visible) frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      visible = e.isIntersecting;
      last = performance.now();
      if (visible) frame = requestAnimationFrame(tick);
    });
    // Watch the whole section: the list itself has no height
    io.observe(list.current.closest('section'));
    return () => { io.disconnect(); cancelAnimationFrame(frame); Engine.clear(engine); };
  }, [items]);

  const lastBump = useRef([]);
  // One impulse away from the pointer; the cooldown stops a swinging tile re-triggering itself
  const bump = (i, e) => {
    const b = bodies.current[i];
    if (!b || e.timeStamp - (lastBump.current[i] ?? -1000) < 700) return;
    lastBump.current[i] = e.timeStamp;
    const box = e.currentTarget.getBoundingClientRect();
    const direction = e.clientX <= box.left + box.width / 2 ? 1 : -1;
    Body.setVelocity(b, { x: direction * BUMP, y: 0 });
  };

  return (
    <ul ref={list} className="talismans">
      {items.map((t, i) => (
        <li key={t.id} className="talisman" style={{ left: u(t.x), top: u(t.ay) }}>
          <svg className="cord" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true"
            style={{ height: u(t.y - HALF_TILE - t.ay) }}>
            <path d="M20 0C32 30 36 70 22 100C14 86 10 64 14 36" />
          </svg>
          <button type="button" className="tile" aria-label={`${t.name}, press to swing`} title={t.name}
            style={{ rotate: `${t.tilt}deg`, top: u(t.y - HALF_TILE - t.ay) }}
            onPointerEnter={(e) => bump(i, e)}
            onClick={(e) => bump(i, e)}>
            <img src={`/assets/logos/${t.id}.svg`} alt="" />
            <span>{t.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
