"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { works, site } from "@/content/site";
import { useLightbox, enquireAbout } from "./Lightbox";
import { Btn } from "./Button";

/**
 * Exhibition index. Desktop: a sticky frame on the left swaps to whichever
 * title is in the middle of the viewport on the right. Mobile: each entry
 * carries its own image.
 */
export function Exhibition() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const { open } = useLightbox();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = works[active];
  const total = String(works.length).padStart(2, "0");

  return (
    <div className="ex">
      <div className="ex__stage">
        <button className="ex__frame" onClick={() => open(cur)} aria-label={`View ${cur.title}, ${cur.views.length} photos`}>
          {works.map((w, k) => (
            <Image
              key={w.slug}
              src={w.image.src}
              alt={w.image.alt}
              width={w.image.w}
              height={w.image.h}
              sizes="(max-width: 900px) 1px, 46vw"
              className={k === active ? "is-active" : ""}
              aria-hidden={k !== active}
            />
          ))}
        </button>
        <div className="ex__readout" aria-hidden="true">
          <span className="ex__count">
            <b>{cur.no}</b> / {total}
          </span>
          <span className="ex__bar">
            <i style={{ transform: `scaleX(${(active + 1) / works.length})` }} />
          </span>
          <span>{cur.views.length > 1 ? `${cur.views.length} photos · click to open` : "Click to enlarge"}</span>
        </div>
      </div>

      <ol className="ex__list">
        {works.map((w, i) => (
          <li
            key={w.slug}
            data-i={i}
            ref={(el) => {
              items.current[i] = el;
            }}
            className={`ex__item ${i === active ? "is-active" : ""}`}
          >
            <button className="ex__thumb" onClick={() => open(w)} aria-label={`View ${w.title}`}>
              <Image src={w.image.src} alt={w.image.alt} width={w.image.w} height={w.image.h} sizes="(max-width: 900px) 92vw, 1px" />
            </button>
            <p className="ex__meta">
              <span>N°{w.no}</span>
              <span>{w.tag}</span>
            </p>
            <h3 className="ex__title">{w.title}</h3>
            <p className="ex__spec">
              {w.medium} · {w.size} {site.unit}
            </p>
            <p className="ex__note">{w.note}</p>
            <div className="ex__actions">
              <Btn variant="line" size="small" onClick={() => open(w)} arrow="↗">
                {w.views.length > 1 ? `${w.views.length} views` : "Enlarge"}
              </Btn>
              <a href="#enquire" className="link" onClick={() => enquireAbout(w.title)}>
                Enquire
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
