"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Work } from "@/content/site";
import { site } from "@/content/site";
import { Btn } from "./Button";

type Ctx = { open: (work: Work, index?: number) => void };
const LightboxCtx = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxCtx);

/** Ask the enquiry form to preselect a work. */
export function enquireAbout(title: string) {
  window.dispatchEvent(new CustomEvent("ue:enquire", { detail: title }));
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [work, setWork] = useState<Work | null>(null);
  const [idx, setIdx] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((w: Work, index = 0) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setWork(w);
    setIdx(index);
  }, []);
  const close = useCallback(() => {
    setWork(null);
    lastFocus.current?.focus();
  }, []);

  const count = work?.views.length ?? 0;
  const go = useCallback((d: number) => setIdx((n) => (n + d + count) % count), [count]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", !!work);
    if (!work) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [work, close, go]);

  const view = work?.views[idx];

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      {work && view && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${work.title}, views`} onClick={close}>
          <div className="lightbox__top" onClick={(e) => e.stopPropagation()}>
            <p>
              <span className="lightbox__no">N°{work.no}</span> {work.title}
              <span className="lightbox__spec">
                {work.medium} · {work.size} {site.unit}
              </span>
            </p>
            <button ref={closeBtn} className="lightbox__close" onClick={close}>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
          <figure className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
            <Image key={view.src} src={view.src} alt={view.alt} width={view.w} height={view.h} sizes="90vw" quality={85} />
          </figure>
          <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox__caption">
              {String(idx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {view.caption}
            </span>
            {count > 1 && (
              <span className="lightbox__nav">
                <button onClick={() => go(-1)} aria-label="Previous view">
                  ←
                </button>
                <button onClick={() => go(1)} aria-label="Next view">
                  →
                </button>
              </span>
            )}
            <Btn
              href="#enquire"
              size="small"
              onClick={() => {
                enquireAbout(work.title);
                close();
              }}
            >
              Enquire about this work
            </Btn>
          </div>
        </div>
      )}
    </LightboxCtx.Provider>
  );
}
