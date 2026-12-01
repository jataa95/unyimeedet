"use client";

import { useEffect, useState, type FormEvent } from "react";
import { allWorks, site } from "@/content/site";
import { Reveal } from "./Reveal";
import { Head } from "./Head";
import { Btn } from "./Button";

const OPTIONS = [
  ...allWorks.map((w) => w.title),
  "A portrait commission in oil",
  "A portrait commission in watercolour",
  "Something else",
];

const INCLUDE = ["Which work, or who you would like painted", "Oil or watercolour, and a size if you have one", "Where you are based, for delivery", "Any date you are working towards"];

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
      <div className="wrap">
        <Head
          no="07"
          kicker="Acquisitions & commissions"
          title={
            <>
              Begin a <em>conversation</em>
            </>
          }
          intro="Ask about a painting you have seen here, or describe the person you would like painted. Every enquiry is answered personally."
        />
        <div className="enquire__grid">
          <Reveal as="aside" className="enquire__side">
            <h3>Helpful to include</h3>
            <ol>
              {INCLUDE.map((t, i) => (
                <li key={t}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </li>
              ))}
            </ol>
            <div className="enquire__direct">
              <p>Or write directly</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                DM on Instagram ↗
              </a>
            </div>
          </Reveal>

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
              <textarea name="message" rows={5} required placeholder="The work, a size, a person, a date…" />
            </label>
            <div className="form__foot form__full">
              <Btn type="submit" variant="ink">
                Send enquiry
              </Btn>
              <p className="form__note" aria-live="polite">
                {sent ? "Your mail app should open with the message ready to send." : "Opens your mail app with the message ready to send."}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
