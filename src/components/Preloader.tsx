"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const MIN_MS = 1600;
const MAX_MS = 4800;

type Phase = "loading" | "complete" | "leaving" | "done";

/**
 * Intro: a single vermilion brushstroke paints itself across the screen while the
 * count climbs, then the ground lifts away to reveal the hero. An inline script in
 * <head> adds `html.preloading` (once per session, skipped for reduced motion),
 * so without JS nothing is ever hidden.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const loaded = useRef(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("preloading")) {
      const t = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t);
    }
    const onLoad = () => (loaded.current = true);
    if (document.readyState === "complete") loaded.current = true;
    else window.addEventListener("load", onLoad, { once: true });

    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();
    let raf = 0;
    let shown = 0;
    const step = (now: number) => {
      const t = now - start;
      const ready = (loaded.current && t > MIN_MS) || t > MAX_MS;
      const target = ready ? 1 : Math.min(0.9, (t / MIN_MS) * 0.9);
      shown += (target - shown) * (ready ? 0.14 : 0.07);
      if (ready && shown > 0.996) shown = 1;
      setProgress(shown);
      if (shown < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      setPhase("complete");
      timers.push(setTimeout(() => setPhase("leaving"), 500));
      timers.push(
        setTimeout(() => {
          html.classList.remove("preloading");
          try {
            sessionStorage.setItem("ue-intro", "1");
          } catch {}
        }, 900),
      );
      timers.push(setTimeout(() => setPhase("done"), 2000));
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "done") return null;
  const pct = Math.round(progress * 100);

  return (
    <div className={`preloader is-${phase}`} aria-hidden="true" style={{ "--p": progress } as CSSProperties}>
      <div className="preloader__inner">
        <p className="preloader__label">Preparing the ground</p>
        <svg className="preloader__stroke" viewBox="0 0 600 80" preserveAspectRatio="none">
          <path d="M8 52 C 90 20, 160 64, 250 40 S 420 18, 500 44 S 580 50, 592 30" pathLength={1} />
        </svg>
        <p className="preloader__name">
          Unyime <em>Edet</em>
        </p>
      </div>
      <div className="preloader__foot">
        <span>Oil &amp; Watercolour</span>
        <span className="preloader__count">{String(pct).padStart(3, "0")}%</span>
      </div>
    </div>
  );
}
