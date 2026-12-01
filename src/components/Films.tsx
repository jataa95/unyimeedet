"use client";

import { useEffect, useRef, useState } from "react";
import { films, type Film } from "@/content/site";

/** Muted studio loops: load and play only while on screen; tap toggles pause. */
function FilmCard({ film }: { film: Film }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce && !userPaused.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    return () => {
      io.disconnect();
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <figure className="film">
      <button className="film__media" onClick={toggle} aria-label={`${paused ? "Play" : "Pause"} film: ${film.title}`}>
        <video ref={ref} src={film.src} poster={film.poster} width={film.w} height={film.h} muted loop playsInline preload="none" />
        <span className={`film__state ${paused ? "is-paused" : ""}`} aria-hidden="true" />
      </button>
      <figcaption>
        <strong>{film.title}</strong>
        <span>{film.caption}</span>
      </figcaption>
    </figure>
  );
}

export function Films() {
  return (
    <div className="films__grid">
      {films.map((f) => (
        <FilmCard key={f.src} film={f} />
      ))}
    </div>
  );
}
