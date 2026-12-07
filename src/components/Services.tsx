"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { services } from "@/lib/data";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".svc__row").forEach((row) => {
        gsap.from(row, {
          clipPath: "inset(0 0 100% 0)",
          y: 40,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });

      if (!window.matchMedia("(pointer: fine)").matches) return;
      const xTo = gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" });
      const rTo = gsap.quickTo(preview.current, "rotate", { duration: 0.8, ease: "power3" });
      let lastX = 0;

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        rTo(gsap.utils.clamp(-15, 15, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      };
      const list = root.current!.querySelector(".svc__list")!;
      list.addEventListener("pointermove", move as EventListener);
      return () => list.removeEventListener("pointermove", move as EventListener);
    },
    { scope: root }
  );

  return (
    <section ref={root} id="services" className="svc">
      <div className="svc__head">
        <span className="tag">(03) — Services</span>
        <p>Four disciplines, one crew. We usually blend all of them on a single project.</p>
      </div>

      <ul className="svc__list" onPointerLeave={() => setActive(null)}>
        {services.map((s, i) => (
          <li
            key={s.title}
            className={`svc__row ${active === i ? "is-active" : ""}`}
            style={{ "--tone": s.tone } as React.CSSProperties}
            onPointerEnter={() => setActive(i)}
          >
            <span className="svc__num">0{i + 1}</span>
            <h3 className="svc__title">
              <span className="roll" data-text={s.title}>
                {s.title}
              </span>
            </h3>
            <p className="svc__desc">{s.desc}</p>
            <span className="svc__arrow" aria-hidden>
              ↗
            </span>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        className={`svc__preview ${active !== null ? "is-visible" : ""}`}
        style={{ "--tone": active !== null ? services[active].tone : "transparent" } as React.CSSProperties}
        aria-hidden
      >
        <div className="svc__preview-inner">
          {services.map((s, i) => (
            <span key={s.title} className={active === i ? "is-on" : ""}>
              {s.title.split(" ")[0]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
