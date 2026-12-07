"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const TEXT =
  "We believe a brand is not a logo. It is a behaviour. So we design things that move, react and remember — identities that breathe, websites that answer back, and moments people feel before they understand.";

// Words that get the accent treatment.
const ACCENTS = new Set(["behaviour.", "move,", "breathe,", "feel"]);

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".manifesto__word",
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".manifesto__text", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );

      gsap.from(".manifesto__label > *", {
        yPercent: 100,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });

      // Spinning badge
      gsap.to(".manifesto__badge svg", {
        rotate: 360,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="studio" className="manifesto">
      <div className="manifesto__label">
        <span className="tag">(01) — Manifesto</span>
      </div>

      <p className="manifesto__text" aria-label={TEXT}>
        {TEXT.split(" ").map((w, i) => (
          <span key={i} className={`manifesto__word ${ACCENTS.has(w) ? "is-accent" : ""}`} aria-hidden>
            {w}{" "}
          </span>
        ))}
      </p>

      <div className="manifesto__foot">
        <div className="manifesto__badge" aria-hidden>
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
            </defs>
            <text>
              <textPath href="#circle">ZUST STUDIO • MADE TO MOVE • SINCE 2019 • </textPath>
            </text>
          </svg>
          <span>✺</span>
        </div>
        <p className="manifesto__aside">
          A tight crew of designers, engineers and motion nerds. No account managers, no hand-offs — the people you meet
          are the people who build it.
        </p>
      </div>
    </section>
  );
}
