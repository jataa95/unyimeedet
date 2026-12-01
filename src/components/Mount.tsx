"use client";

import Image from "next/image";
import type { Work } from "@/content/site";
import { site } from "@/content/site";
import { useLightbox, enquireAbout } from "./Lightbox";
import { Reveal } from "./Reveal";

/** A watercolour shown as it would hang: in a mat and frame, with a museum wall label. */
export function Mount({ work, delay = 0 }: { work: Work; delay?: number }) {
  const { open } = useLightbox();
  const n = work.views.length;
  return (
    <Reveal as="article" className="mount" delay={delay}>
      <button className="mount__frame" onClick={() => open(work)} aria-label={`View ${work.title}${n > 1 ? `, ${n} photos` : ""}`}>
        <span className="mount__mat">
          <Image src={work.image.src} alt={work.image.alt} width={work.image.w} height={work.image.h} sizes="(max-width: 760px) 80vw, 36vw" />
        </span>
      </button>
      <div className="mount__label">
        <p className="mount__no">N°{work.no}</p>
        <h3>{work.title}</h3>
        <p className="mount__spec">
          {work.medium}
          <br />
          {work.size} {site.unit}
        </p>
        <p className="mount__note">{work.note}</p>
        <div className="mount__actions">
          <button className="link" onClick={() => open(work)}>
            {n > 1 ? `${n} views` : "Enlarge"}
          </button>
          <a href="#enquire" className="link" onClick={() => enquireAbout(work.title)}>
            Enquire
          </a>
        </div>
      </div>
    </Reveal>
  );
}
