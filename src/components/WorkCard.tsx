"use client";

import Image from "next/image";
import type { Work } from "@/content/site";
import { site } from "@/content/site";
import { useLightbox, enquireAbout } from "./Lightbox";
import { Reveal } from "./Reveal";

export function WorkCard({ work, className = "", sizes, delay = 0 }: { work: Work; className?: string; sizes: string; delay?: number }) {
  const { open } = useLightbox();
  const n = work.views.length;
  return (
    <Reveal as="article" className={`work ${className}`} delay={delay}>
      <button className="work__media" onClick={() => open(work)} aria-label={`View ${work.title}${n > 1 ? `, ${n} views` : ""}`}>
        <Image src={work.image.src} alt={work.image.alt} width={work.image.w} height={work.image.h} sizes={sizes} />
        <span className="work__hint">{n > 1 ? `View ${n} photos` : "View larger"}</span>
      </button>
      <div className="work__body">
        <p className="work__meta">
          <span>N°{work.no}</span>
          <span className="work__tag">{work.tag}</span>
        </p>
        <h3 className="work__title">{work.title}</h3>
        <p className="work__spec">
          {work.medium} · {work.size} {site.unit}
        </p>
        <p className="work__note">{work.note}</p>
        <div className="work__actions">
          <button className="link" onClick={() => open(work)}>
            {n > 1 ? `See all ${n} views` : "View larger"}
          </button>
          <a href="#enquire" className="link" onClick={() => enquireAbout(work.title)}>
            Enquire
          </a>
        </div>
      </div>
    </Reveal>
  );
}
