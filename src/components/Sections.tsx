import Image from "next/image";
import { works, watercolours, states, artistFacts, process, details, faqs, site, nav, allWorks } from "@/content/site";
import { Reveal } from "./Reveal";
import { Head } from "./Head";
import { Exhibition } from "./Exhibition";
import { Mount } from "./Mount";
import { Films } from "./Films";

export function Works() {
  return (
    <section className="section works" id="works">
      <div className="wrap">
        <Head
          no="01"
          kicker="Selected works · Oil on canvas"
          aside={`${String(works.length).padStart(2, "0")} paintings`}
          title={
            <>
              Faces that hold <em>the light</em>
            </>
          }
          intro="Portraits and figures painted from life and memory. Some are quiet, some are devout, all of them look back at you."
        />
        <Exhibition />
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
          kicker="Watercolour on paper"
          aside="02 works"
          title={
            <>
              Where the water <em>was held back</em>
            </>
          }
          intro="In the watercolours the pigment is allowed to pool, bloom and run. The face is the part left unflooded."
        />
        <div className="mounts">
          {watercolours.map((w, i) => (
            <Mount key={w.slug} work={w} delay={i * 120} />
          ))}
        </div>

        <div className="states">
          <Reveal as="p" className="states__lead">
            “While creating this piece I had to pause for a while to reflect on the states of our existence.”
            <span>Unyime Edet, on States of Existence</span>
          </Reveal>
          <ol className="states__list">
            {states.map((s, i) => (
              <Reveal as="li" key={s.when} delay={i * 120}>
                <span className="states__when">{s.when}</span>
                <span className="states__word">{s.word}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Artist() {
  return (
    <section className="section artist" id="artist">
      <div className="wrap">
        <Head
          no="03"
          kicker="The artist"
          title={
            <>
              Painting what <em>a face keeps</em>
            </>
          }
        />
        <div className="artist__grid">
          <Reveal as="figure" className="artist__photo">
            <Image src="/works/artist-eyes.webp" alt="Unyime Edet seated on a stool in the studio, studying the painting Eyes on Target on the wall." width={1440} height={1293} sizes="(max-width: 900px) 92vw, 42vw" />
            <figcaption>In the studio with Eyes on Target</figcaption>
          </Reveal>
          <div className="artist__bio">
            <Reveal as="p" className="artist__lead" delay={80}>
              Unyime Edet is a figurative painter working in oil and watercolour.
            </Reveal>
            <Reveal as="p" delay={140}>
              The work stays close to people: a girl bowed in supplication, a poet in a red gele, a man sighting down a cue. Each is caught in a moment of inward attention.
            </Reveal>
            <Reveal as="p" delay={200}>
              On canvas, the paint goes down in knifed, angular planes over warm toned grounds. On paper, colour is left to bloom and drip. In both, light is placed last and the rest of the picture is built to make room for it.
            </Reveal>
            <Reveal as="blockquote" className="quote" delay={260}>
              <p>“…when your eye be single, your whole body is full of light.”</p>
              <cite>On Eyes on Target</cite>
            </Reveal>
          </div>
          <Reveal as="dl" className="facts" delay={160}>
            {artistFacts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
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
            <Reveal as="li" key={p.no} className="step" delay={i * 120}>
              <div className="step__head">
                <span className="step__no">{p.no}</span>
                <i className="step__line" />
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="step__img">
                <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(max-width: 760px) 92vw, 30vw" />
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="films">
          <Reveal className="films__head">
            <p>Films from the studio</p>
            <span>Muted · tap a film to pause</span>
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
        <div className="bento">
          {details.map((d, i) => (
            <Reveal as="figure" key={d.src} className={`detail detail--${i}`} delay={(i % 4) * 80}>
              <Image src={d.src} alt={`Detail from ${d.from}: ${d.title.toLowerCase()}.`} width={800} height={800} sizes={i === 0 ? "(max-width: 760px) 92vw, 48vw" : "(max-width: 760px) 46vw, 24vw"} />
              <figcaption>
                <strong>{d.title}</strong>
                <span>{d.from}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap">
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
            <Reveal as="details" key={f.q} className="qa" delay={(i % 3) * 60}>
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
        <div className="footer__cols">
          <div className="footer__brand">
            <p className="footer__mark">
              Unyime <em>Edet</em>
            </p>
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
