"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { allWorks, site } from "@/content/site";
import { Reveal } from "./Reveal";

const OPTIONS = [
  ...allWorks.map((w) => w.title),
  "A portrait commission in oil",
  "A portrait commission in watercolour",
  "Something else",
];

/**
 * There is no backend: the form composes an email in the visitor's mail app,
 * addressed to the studio, so nothing is stored or sent anywhere else.
 */
export function Enquire() {
  const [interest, setInterest] = useState(OPTIONS[OPTIONS.length - 3]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      if (OPTIONS.includes(t)) setInterest(t);
    };
    window.addEventListener("ue:enquire", on);
    return () => window.removeEventListener("ue:enquire", on);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") || "").trim();
    const subject = `Enquiry: ${interest}${name ? ` from ${name}` : ""}`;
    const body = [
      `Hello Unyime,`,
      ``,
      String(d.get("message") || "").trim(),
      ``,
      `Interested in: ${interest}`,
      d.get("location") ? `Based in: ${d.get("location")}` : "",
      ``,
      `${name}`,
      `${d.get("email") || ""}`,
    ]
      .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="section enquire" id="enquire">
      <div className="wrap enquire__grid">
        <div className="enquire__side">
          <Reveal as="p" className="kicker">
            <span>(07)</span> Acquisitions &amp; commissions
          </Reveal>
          <Reveal as="h2" className="head__title" delay={80}>
            Begin a <em>conversation</em>
          </Reveal>
          <Reveal as="p" className="head__intro" delay={160}>
            Ask about a painting you have seen here, or describe the person you would like painted. Every enquiry is answered personally.
          </Reveal>
          <Reveal className="enquire__img" delay={220}>
            <Image src="/works/detail-justway.webp" alt="Close detail of a painted face from Just the Way You Are." width={1200} height={1200} sizes="(max-width: 900px) 60vw, 26vw" />
            <span>Originals + portrait commissions</span>
          </Reveal>
        </div>

        <Reveal as="form" className="form" onSubmit={submit} delay={120}>
          <label>
            <span>Your name</span>
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            <span>I’m interested in</span>
            <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
              {OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Where are you based?</span>
            <input name="location" placeholder="City, country" autoComplete="country-name" />
          </label>
          <label className="form__full">
            <span>Your message</span>
            <textarea name="message" rows={5} required placeholder="Tell the studio what you have in mind: the work, a size, a person, a date…" />
          </label>
          <div className="form__foot form__full">
            <button className="btn" type="submit">
              Send enquiry
            </button>
            <p className="form__note" aria-live="polite">
              {sent ? "Your mail app should open with the message ready to send." : "Opens your mail app with the message ready to send."}
            </p>
          </div>
          <p className="form__direct form__full">
            Or write directly to <a href={`mailto:${site.email}`}>{site.email}</a>, or send a DM on{" "}
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
