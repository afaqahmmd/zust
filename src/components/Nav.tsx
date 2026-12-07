"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, onSiteLoaded } from "@/lib/gsap";
import Magnetic from "./Magnetic";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#studio", label: "Studio" },
  { href: "#contact", label: "Contact" },
];

function scrollToHash(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return;
  e.preventDefault();
  if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.6 });
  else target.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    (_ctx, contextSafe) => {
      gsap.set(".nav__item", { yPercent: 120 });
      return onSiteLoaded(
        contextSafe!(() => {
          gsap.to(".nav__item", { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06, delay: 0.5 });
        })
      );
    },
    { scope: root }
  );

  // Hide on scroll down, reveal on scroll up.
  useGSAP(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      root.current?.classList.toggle("is-hidden", y > last && y > 200 && !open);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header ref={root} className={`nav ${open ? "is-open" : ""}`}>
      <a href="#top" className="nav__logo" onClick={(e) => scrollToHash(e, "#top")} aria-label="ZUST home">
        <span className="nav__item">ZUST®</span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav__link" onClick={(e) => scrollToHash(e, l.href)}>
            <span className="nav__item">
              <span className="roll" data-text={l.label}>
                {l.label}
              </span>
            </span>
          </a>
        ))}
      </nav>

      <div className="nav__right">
        <span className="nav__item nav__status">
          <i className="pulse" /> Booking Q1 2027
        </span>
        <Magnetic>
          <button
            className="nav__item nav__menu"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span />
            <span />
          </button>
        </Magnetic>
      </div>

      <div className="nav__overlay" aria-hidden={!open}>
        {LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            className="nav__overlay-link"
            style={{ transitionDelay: open ? `${0.1 + i * 0.06}s` : "0s" }}
            onClick={(e) => {
              setOpen(false);
              scrollToHash(e, l.href);
            }}
          >
            <sup>0{i + 1}</sup>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
