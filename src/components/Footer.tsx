"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Magnetic from "./Magnetic";

const SOCIALS = ["Instagram", "Behance", "LinkedIn", "Dribbble"];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    fmt();
    const id = setInterval(fmt, 1000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time || "--:--:--"}</span>;
}

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".cta__line > span", {
        yPercent: 110,
        rotate: 3,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".cta", start: "top 75%" },
      });

      // Giant wordmark rises letter by letter as the page bottoms out.
      gsap.from(".footer__mark span", {
        yPercent: 100,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: { trigger: ".footer__mark", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <footer ref={root} id="contact" className="footer">
      <div className="cta">
        <span className="tag">(04) — Contact</span>
        <h2 className="cta__title">
          <span className="cta__line">
            <span>Let&apos;s make</span>
          </span>
          <span className="cta__line">
            <span>
              it <em>move.</em>
            </span>
          </span>
        </h2>

        <div className="cta__row">
          <Magnetic strength={0.45}>
            <a href="mailto:hello@zust.studio" className="cta__btn" data-cursor="Write us">
              <span>Start a project</span>
            </a>
          </Magnetic>
          <a href="mailto:hello@zust.studio" className="cta__mail">
            <span className="roll" data-text="hello@zust.studio">
              hello@zust.studio
            </span>
          </a>
        </div>
      </div>

      <div className="footer__grid">
        <div>
          <span className="footer__label">Local time</span>
          <Clock />
        </div>
        <div>
          <span className="footer__label">Socials</span>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s}>
                <a href="#" className="footer__link">
                  <span className="roll" data-text={s}>
                    {s}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="footer__label">Newsletter</span>
          <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@domain.com" aria-label="Email address" />
            <button type="submit" aria-label="Subscribe">
              →
            </button>
          </form>
        </div>
        <div className="footer__legal">
          <span>© 2026 ZUST Studio</span>
          <span>Made to move.</span>
        </div>
      </div>

      <div className="footer__mark" aria-hidden>
        {"ZUST".split("").map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </div>
    </footer>
  );
}
