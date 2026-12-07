"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { stats } from "@/lib/data";

export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat__value").forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });

      gsap.from(".stat", {
        y: 50,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="stats" aria-label="Studio in numbers">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <p className="stat__num">
            <span className="stat__value" data-value={s.value}>
              0
            </span>
            <span className="stat__suffix">{s.suffix}</span>
          </p>
          <p className="stat__label">{s.label}</p>
        </div>
      ))}
    </section>
  );
}
