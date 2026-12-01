"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { works, site } from "@/content/site";

const featured = [works[0], works[2], works[1]];
const INTERVAL = 5200;

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.documentElement.classList.contains("preloading")) setI((n) => (n + 1) % featured.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  const w = featured[i];

  return (
    <section className="hero" id="top">
      <div className="hero__grid wrap">
        <div className="hero__copy">
          <p className="hero__meta enter" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span>{site.role}</span>
            <span>{site.media}</span>
            <span>Portfolio · {site.year}</span>
          </p>
          <h1 className="hero__title">
            <span className="line">
              <span className="line__in">Unyime</span>
            </span>
            <span className="line">
              <span className="line__in" style={{ "--d": "120ms" } as React.CSSProperties}>
                <em>Edet</em>
              </span>
            </span>
          </h1>
          <p className="hero__lede enter" style={{ "--d": "320ms" } as React.CSSProperties}>
            {site.tagline}
          </p>
          <div className="hero__ctas enter" style={{ "--d": "440ms" } as React.CSSProperties}>
            <a href="#works" className="btn">
              View the works
            </a>
            <a href="#enquire" className="btn btn--ghost">
              Commission a portrait
            </a>
          </div>
        </div>

        <figure className="hero__art enter" style={{ "--d": "200ms" } as React.CSSProperties}>
          <div className="hero__frame">
            {featured.map((f, k) => (
              <Image
                key={f.slug}
                src={f.image.src}
                alt={f.image.alt}
                width={f.image.w}
                height={f.image.h}
                sizes="(max-width: 900px) 92vw, 44vw"
                preload={k === 0}
                className={k === i ? "is-active" : ""}
                aria-hidden={k !== i}
              />
            ))}
          </div>
          <figcaption className="hero__caption" aria-live="polite">
            <span className="hero__eyebrow">On view · N°{w.no}</span>
            <span className="hero__work">{w.title}</span>
            <span className="hero__spec">
              {w.medium} · {w.size} {site.unit}
            </span>
            <span className="hero__dots" aria-hidden="true">
              {featured.map((f, k) => (
                <i key={f.slug} className={k === i ? "is-active" : ""} />
              ))}
            </span>
          </figcaption>
        </figure>
      </div>
      <a href="#works" className="hero__scroll" aria-label="Scroll to the works">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}
