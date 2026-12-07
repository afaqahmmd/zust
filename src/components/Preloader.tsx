"use client";

import { useRef } from "react";
import { gsap, useGSAP, LOADED_EVENT } from "@/lib/gsap";

const WORDS = ["Kinetic", "Restless", "Electric", "Alive", "ZUST"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const finish = () => {
        html.dataset.loaded = "true";
        window.dispatchEvent(new Event(LOADED_EVENT));
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(root.current, { autoAlpha: 0 });
        finish();
        return;
      }

      const counter = { v: 0 };
      const tl = gsap.timeline();

      tl.to(counter, {
        v: 100,
        duration: 2.4,
        ease: "power3.inOut",
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      });

      // Cycle through words while counting.
      const words = gsap.utils.toArray<HTMLElement>(".pre__word");
      // CSS pre-hides words with translateY(110%); swap that for yPercent so GSAP owns the offset.
      gsap.set(words, { y: 0, yPercent: 110 });
      words.forEach((w, i) => {
        const at = i * 0.48;
        tl.fromTo(w, { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "expo.out" }, at);
        if (i < words.length - 1) tl.to(w, { yPercent: -110, duration: 0.25, ease: "power3.in" }, at + 0.25);
      });

      tl.to(".pre__bar-fill", { scaleX: 1, duration: 2.4, ease: "power3.inOut" }, 0)
        .to(".pre__meta, .pre__count, .pre__bar", { autoAlpha: 0, duration: 0.3 }, "+=0.15")
        .to(".pre__word", { yPercent: -110, duration: 0.5, ease: "expo.in" }, "<")
        .to(".pre__panel", {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
          stagger: 0.06,
        })
        .add(finish, "-=0.55")
        .set(root.current, { display: "none" });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="pre" aria-hidden>
      <div className="pre__panels">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="pre__panel" />
        ))}
      </div>
      <div className="pre__meta">
        <span>ZUST® Studio</span>
        <span>Loading experience</span>
      </div>
      <div className="pre__words">
        {WORDS.map((w) => (
          <span key={w} className="pre__word">
            {w}
          </span>
        ))}
      </div>
      <div className="pre__bottom">
        <div className="pre__bar">
          <span className="pre__bar-fill" />
        </div>
        <span ref={count} className="pre__count">
          000
        </span>
      </div>
    </div>
  );
}
