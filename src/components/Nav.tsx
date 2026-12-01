"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="nav__bar wrap">
          <a href="#top" className="nav__brand" onClick={close}>
            Unyime <em>Edet</em>
          </a>
          <nav className="nav__links" aria-label="Main">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                <span className="nav__no">{n.no}</span>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#enquire" className="btn btn--small nav__cta">
            Enquire
          </a>
          <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <i />
            <i />
          </button>
        </div>
      </header>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav className="menu__list wrap" aria-label="Menu">
          {[...nav, { no: "06", label: "Enquire", href: "#enquire" }].map((n, i) => (
            <a key={n.href} href={n.href} onClick={close} style={{ "--i": i } as React.CSSProperties}>
              <span className="menu__no">{n.no}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot wrap">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>
      </div>
    </>
  );
}
