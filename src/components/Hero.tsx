"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { works, site } from "@/content/site";
import { useLightbox } from "./Lightbox";
import { Btn } from "./Button";

/** The hang: relative heights, centre-aligned like a gallery wall, Supplication in the middle. */
const hang = [
  { slug: "the-stare", k: 0.64 },
  { slug: "just-the-way-you-are", k: 0.82 },
  { slug: "supplication", k: 1 },
  { slug: "eyes-on-target", k: 0.74 },
  { slug: "a-safe-zone", k: 0.88 },
];

export function Hero() {
  const wall = useRef<HTMLDivElement>(null);
  const { open } = useLightbox();

  // The wall drifts sideways as you scroll away from it.
  useEffect(() => {
    const el = wall.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--s", String(Math.min(1, window.scrollY / window.innerHeight))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const pieces = hang.map((h) => ({ ...h, w: works.find((w) => w.slug === h.slug)! }));

  return (
    <section className="hero" id="top">
      <div className="hero__top wrap">
        <p className="hero__meta enter">
          <span>{site.role}</span>
          <span>{site.media}</span>
          <span>Portfolio {site.year}</span>
        </p>
        <p className="hero__lede enter" style={{ "--d": "120ms" } as CSSProperties}>
          {site.tagline}
        </p>
        <div className="hero__ctas enter" style={{ "--d": "220ms" } as CSSProperties}>
          <Btn href="#works">View the works</Btn>
          <Btn href="#enquire" variant="line">
            Commission a portrait
          </Btn>
        </div>
      </div>

      <div className="wall" ref={wall}>
        <div className="wall__rail">
          {pieces.map(({ w, k }, i) => (
            <figure
              key={w.slug}
              className="wall__piece enter"
              style={{ "--k": k, "--ar": w.image.w / w.image.h, "--d": `${280 + i * 90}ms` } as CSSProperties}
            >
              <button className="wall__frame" onClick={() => open(w)} aria-label={`View ${w.title}`}>
                <Image src={w.image.src} alt={w.image.alt} width={w.image.w} height={w.image.h} sizes="(max-width: 760px) 60vw, 26vw" preload={w.slug === "supplication"} />
              </button>
              <figcaption>
                <span>N°{w.no}</span> {w.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <h1 className="hero__name">
        <span className="line">
          <span className="line__in">Unyime</span>
        </span>{" "}
        <span className="line">
          <span className="line__in" style={{ "--d": "120ms" } as CSSProperties}>
            <em>Edet</em>
          </span>
        </span>
      </h1>
    </section>
  );
}
