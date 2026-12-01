import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Section header: an index bar (number · kicker · aside), then title and intro side by side. */
export function Head({ no, kicker, title, intro, aside }: { no: string; kicker: string; title: ReactNode; intro?: string; aside?: string }) {
  return (
    <header className="sh">
      <Reveal className="sh__bar">
        <span className="sh__no">{no}</span>
        <span className="sh__kicker">{kicker}</span>
        {aside && <span className="sh__aside">{aside}</span>}
      </Reveal>
      <div className="sh__body">
        <Reveal as="h2" className="sh__title" delay={80}>
          {title}
        </Reveal>
        {intro && (
          <Reveal as="p" className="sh__intro" delay={160}>
            {intro}
          </Reveal>
        )}
      </div>
    </header>
  );
}
