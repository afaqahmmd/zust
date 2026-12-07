"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const ROWS = [
  ["Kinetic brands", "Real-time worlds", "Type in motion", "Interfaces with a pulse"],
  ["Shaders", "Sound", "Strategy", "Stories", "Systems", "Speed"],
];

function Star() {
  return (
    <svg className="marquee__star" viewBox="0 0 40 40" aria-hidden>
      <path d="M20 0 L23 17 L40 20 L23 23 L20 40 L17 23 L0 20 L17 17 Z" fill="currentColor" />
    </svg>
  );
}

export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tracks = gsap.utils.toArray<HTMLElement>(".marquee__track");
      const stars = gsap.utils.toArray<SVGElement>(".marquee__star");
      const state =tracks.map((_, i) => ({ x: 0, dir: i % 2 === 0 ? -1 : 1 }));
      let boost = 0;
      let lastY = window.scrollY;

      const tick = (_t: number, dt: number) => {
        const y = window.scrollY;
        const v = y - lastY;
        lastY = y;
        boost += (Math.min(Math.abs(v), 80) * 0.25 - boost) * 0.1;
        const flip = v < -1 ? -1 : 1;

        tracks.forEach((track, i) => {
          const s = state[i];
          const half = track.scrollWidth / 2;
          s.x += s.dir * flip * (1 + boost) * dt * 0.06;
          s.x = gsap.utils.wrap(-half, 0, s.x);
          gsap.set(track, { x: s.x });
        });
        gsap.set(stars, { rotate: `+=${(1 + boost) * 1.5}` });
      };

      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root }
  );

  return (
    <section ref={root} className="marquee" aria-label="What we do">
      {ROWS.map((row, r) => (
        <div key={r} className={`marquee__row ${r === 1 ? "marquee__row--alt" : ""}`}>
          <div className="marquee__track">
            {[0, 1].map((copy) =>
              [...row, ...row].map((word, i) => (
                <span key={`${copy}-${i}`} className="marquee__item" aria-hidden={copy === 1}>
                  {word}
                  <Star />
                </span>
              ))
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
