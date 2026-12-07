"use client";

import { useRef } from "react";
import { gsap, useGSAP, onSiteLoaded } from "@/lib/gsap";
import ShaderCanvas from "./ShaderCanvas";

const LETTERS = ["Z", "U", "S", "T"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      gsap.set(".hero__letter", { yPercent: 105, rotate: 6 });
      gsap.set(".hero__line > span", { yPercent: 110 });
      gsap.set(".hero__fade", { autoAlpha: 0, y: 20 });

      // contextSafe keeps the deferred callback's selectors scoped to this component.
      const stop = onSiteLoaded(contextSafe!(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(".hero__letter", { yPercent: 0, rotate: 0, duration: 1.6, stagger: 0.08 })
          .to(".hero__line > span", { yPercent: 0, duration: 1.2, stagger: 0.08 }, "-=1.2")
          .to(".hero__fade", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, "-=1");
      }));

      // Scroll: letters drift apart at different speeds, the whole hero sinks and dims.
      const letters = gsap.utils.toArray<HTMLElement>(".hero__mask");
      const speeds = [-30, 15, -10, 35];
      letters.forEach((l, i) => {
        gsap.to(l, {
          yPercent: speeds[i],
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      gsap.to(".hero__inner", {
        yPercent: 25,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      return stop;
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" className="hero">
      <ShaderCanvas className="hero__canvas" />

      <div className="hero__inner">
        <div className="hero__top">
          <p className="hero__line">
            <span>Independent studio</span>
          </p>
          <p className="hero__line hero__line--right">
            <span>
              Kinetic brands &amp;
              <br />
              digital experiences
            </span>
          </p>
        </div>

        <h1 className="hero__title" aria-label="ZUST">
          {LETTERS.map((l, i) => (
            <span key={i} className="hero__mask" aria-hidden>
              <span className="hero__letter">{l}</span>
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <p className="hero__fade hero__lede">
            We build identities, websites and real-time worlds for brands that refuse to sit still.
          </p>
          <div className="hero__fade hero__scroll">
            <span>Scroll</span>
            <i />
          </div>
          <div className="hero__fade hero__coords">
            <span>EST. 2019</span>
            <span>Worldwide / Remote</span>
          </div>
        </div>
      </div>
    </section>
  );
}
