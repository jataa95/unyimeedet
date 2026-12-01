import Image from "next/image";
import { works, watercolours, states, artistFacts, process, details, faqs, site, nav, allWorks } from "@/content/site";
import { Reveal } from "./Reveal";
import { WorkCard } from "./WorkCard";
import { Films } from "./Films";

function Head({ no, kicker, title, intro, aside }: { no: string; kicker: string; title: React.ReactNode; intro?: string; aside?: string }) {
  return (
    <div className="head">
      <Reveal as="p" className="kicker">
        <span>({no})</span> {kicker}
      </Reveal>
      <Reveal as="h2" className="head__title" delay={80}>
        {title}
      </Reveal>
      {(intro || aside) && (
        <Reveal className="head__row" delay={160}>
          {intro && <p className="head__intro">{intro}</p>}
          {aside && <p className="head__aside">{aside}</p>}
        </Reveal>
      )}
    </div>
  );
}

export function Works() {
  const layout = ["w--tall", "w--wide", "w--a", "w--b", "w--c"];
  return (
    <section className="section works" id="works">
      <div className="wrap">
        <Head
          no="01"
          kicker="Selected works · Oil"
          title={
            <>
              Faces that hold <em>the light</em>
            </>
          }
          intro="Portraits and figures painted from life and memory. Some are quiet, some are devout, all of them look back at you."
          aside={`${String(works.length).padStart(2, "0")} paintings`}
        />
        <div className="works__grid">
          {works.map((w, i) => (
            <WorkCard key={w.slug} work={w} className={layout[i]} delay={(i % 2) * 90} sizes="(max-width: 760px) 92vw, (max-width: 1200px) 50vw, 640px" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Watercolour() {
  return (
    <section className="section paper" id="watercolour">
      <div className="wrap">
        <Head
          no="02"
          kicker="Watercolour · On paper"
          title={
            <>
              Where the water <em>was held back</em>
            </>
          }
          intro="In the watercolours the pigment is allowed to pool, bloom and run. The face is the part left unflooded."
          aside="21 × 24 in · 2 works"
        />
        <div className="water__grid">
          {watercolours.map((w, i) => (
            <WorkCard key={w.slug} work={w} delay={i * 120} sizes="(max-width: 760px) 92vw, 46vw" />
          ))}
        </div>

        <Reveal className="states">
          <p className="states__lead">
            “While creating this piece I had to pause for a while to reflect on the states of our existence.”
            <span>On States of Existence</span>
          </p>
          <ol className="states__list">
            {states.map((s, i) => (
              <li key={s.when} style={{ "--i": i } as React.CSSProperties}>
                <span className="states__when">{s.when}</span>
                <span className="states__word">{s.word}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function Artist() {
  return (
    <section className="section artist" id="artist">
      <div className="wrap artist__grid">
        <Reveal className="artist__photo">
          <Image src="/works/artist-eyes.webp" alt="Unyime Edet seated on a stool in the studio, studying the painting Eyes on Target on the wall." width={1440} height={1293} sizes="(max-width: 900px) 92vw, 48vw" />
          <span className="artist__cap">In the studio with Eyes on Target</span>
        </Reveal>
        <div className="artist__copy">
          <Head
            no="03"
            kicker="The artist"
            title={
              <>
                Painting what <em>a face keeps</em>
              </>
            }
          />
          <Reveal as="p" className="artist__p" delay={120}>
            Unyime Edet is a figurative painter working in oil and watercolour. The work stays close to people: a girl bowed in supplication, a poet in a red gele, a man sighting down a cue. Each is caught in a moment of inward attention.
          </Reveal>
          <Reveal as="p" className="artist__p" delay={180}>
            On canvas, the paint goes down in knifed, angular planes over warm toned grounds. On paper, colour is left to bloom and drip. In both, light is placed last and the rest of the picture is built to make room for it.
          </Reveal>
          <Reveal as="dl" className="facts" delay={240}>
            {artistFacts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </Reveal>
          <Reveal as="blockquote" className="quote" delay={300}>
            <p>“…when your eye be single, your whole body is full of light.”</p>
            <cite>Unyime Edet, on Eyes on Target</cite>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <section className="section studio" id="studio">
      <div className="wrap">
        <Head
          no="04"
          kicker="In the studio"
          title={
            <>
              From first line <em>to held light</em>
            </>
          }
          intro="How one painting, Eyes on Target, moved from a charcoal drawing on an orange ground to the finished canvas."
        />
        <ol className="steps">
          {process.map((p, i) => (
            <Reveal as="li" key={p.no} className="step" delay={i * 110}>
              <div className="step__img">
                <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(max-width: 760px) 92vw, 31vw" />
              </div>
              <span className="step__no">{p.no}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </ol>

        <div className="films">
          <Reveal as="p" className="films__label">
            Films from the studio <span>· plays muted, tap to pause</span>
          </Reveal>
          <Films />
        </div>
      </div>
    </section>
  );
}

export function UpClose() {
  return (
    <section className="section close" id="close">
      <div className="wrap">
        <Head
          no="05"
          kicker="Up close"
          title={
            <>
              Every stroke <em>is a decision</em>
            </>
          }
          intro="Cropped from the paintings: the knife marks, the blooms and the single bead that only show up when you step in."
        />
      </div>
      <div className="close__rail">
        {details.map((d, i) => (
          <Reveal as="figure" key={d.src} className="detail" delay={(i % 4) * 80}>
            <div className="detail__img">
              <Image src={d.src} alt={`Detail from ${d.from}: ${d.title.toLowerCase()}.`} width={800} height={800} sizes="(max-width: 760px) 72vw, 26vw" />
            </div>
            <figcaption>
              <strong>{d.title}</strong>
              <span>{d.from}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap faq__grid">
        <Head
          no="06"
          kicker="Questions"
          title={
            <>
              Before you <em>begin</em>
            </>
          }
          intro="The things collectors and commissioners usually ask first. Anything else, just write."
        />
        <div className="faq__list">
          {faqs.map((f, i) => (
            <Reveal as="details" key={f.q} className="qa" delay={i * 50}>
              <summary>
                <span className="qa__no">{String(i + 1).padStart(2, "0")}</span>
                <span className="qa__q">{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <div className="qa__a">
                <p>{f.a}</p>
                <a href="#enquire" className="link">
                  Ask the studio
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__big" aria-hidden="true">
          Unyime <em>Edet</em>
        </p>
        <div className="footer__cols">
          <div className="footer__brand">
            <p>{site.tagline}</p>
          </div>
          <div>
            <h4>Explore</h4>
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>
          <div>
            <h4>Works</h4>
            {allWorks.map((w) => (
              <a key={w.slug} href={w.medium.startsWith("Water") ? "#watercolour" : "#works"}>
                {w.title}
              </a>
            ))}
          </div>
          <div>
            <h4>Studio</h4>
            <a href={`mailto:${site.email}`}>Email the studio</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              @{site.handle}
            </a>
            <a href="#enquire">Commissions</a>
          </div>
        </div>
        <div className="footer__base">
          <p>
            © {site.year} {site.name}. All works and images © the artist.
          </p>
          <a href="#top">Back to top ↑</a>
          <p>
            Built by{" "}
            <a href={site.builtBy.href} target="_blank" rel="noreferrer">
              {site.builtBy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
