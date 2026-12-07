"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { projects } from "@/lib/data";
import ProjectArt from "./ProjectArt";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the section and translate the track horizontally.
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const scroll = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(".work__progress-fill", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });

        // Inner parallax + skew tied to the horizontal motion.
        gsap.utils.toArray<HTMLElement>(".work__card").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".work__art-inner"),
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scroll,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
          gsap.from(card.querySelectorAll(".work__meta > *"), {
            yPercent: 100,
            autoAlpha: 0,
            stagger: 0.05,
            duration: 0.8,
            ease: "expo.out",
            scrollTrigger: { trigger: card, containerAnimation: scroll, start: "left 85%" },
          });
        });
      });

      // Mobile: simple reveal per card.
      mm.add("(max-width: 899px)", () => {
        gsap.utils.toArray<HTMLElement>(".work__card").forEach((card) => {
          gsap.from(card, {
            y: 60,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 85%" },
          });
        });
      });

      gsap.from(".work__heading .line > span", {
        yPercent: 110,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="work" className="work">
      <div ref={track} className="work__track">
        <div className="work__intro">
          <span className="tag">(02) — Selected work</span>
          <h2 className="work__heading">
            <span className="line">
              <span>Things</span>
            </span>
            <span className="line">
              <span>
                that <em>move</em>
              </span>
            </span>
          </h2>
          <p className="work__note">
            A handful of recent launches. Keep scrolling — the gallery slides sideways.
          </p>
        </div>

        {projects.map((p) => (
          <article key={p.id} className="work__card" data-cursor="View">
            <div className="work__art" style={{ "--tone": p.tone } as React.CSSProperties}>
              <div className="work__art-inner">
                <ProjectArt art={p.art} tone={p.tone} />
              </div>
              <span className="work__index">{p.id}</span>
            </div>
            <div className="work__meta">
              <h3>{p.name}</h3>
              <p>
                {p.client} <span>·</span> {p.year}
              </p>
              <ul>
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div className="work__outro">
          <a href="#contact" className="work__all" data-cursor="Say hi">
            <span>Your project</span>
            <span>could be here →</span>
          </a>
        </div>
      </div>

      <div className="work__progress" aria-hidden>
        <span className="work__progress-fill" />
      </div>
    </section>
  );
}
