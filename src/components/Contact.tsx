"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";

const details = [
  {
    label: "Visit",
    lines: ["14 Riverside Gardens", "Fairwater, RT7 2QN"],
    icon: (
      <>
        <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    label: "Call",
    lines: ["(555) 014-1962"],
    icon: (
      <path d="M4 5c0-.6.4-1 1-1h3l1.5 4L7.5 9.5a13 13 0 0 0 7 7L16 14.5l4 1.5v3c0 .6-.4 1-1 1C10.8 20 4 13.2 4 5z" />
    ),
  },
  {
    label: "Write",
    lines: ["hello@riversidetennis.club"],
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
  {
    label: "Open",
    lines: ["Mon – Fri · 7 am – 10 pm", "Sat – Sun · 8 am – 8 pm"],
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="scroll-mt-18 bg-parchment py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="We Look Forward to Meeting You"
          description="Book a court, arrange a lesson or simply come for a tour of the grounds — send us a message and we will reply within one working day."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </span>
                <div>
                  <dt className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-ink/50">
                    {item.label}
                  </dt>
                  {item.lines.map((line) => (
                    <dd key={line} className="mt-1 text-sm leading-relaxed text-ink/80">
                      {line}
                    </dd>
                  ))}
                </div>
              </div>
            ))}
          </dl>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[0.65rem] font-bold uppercase tracking-[0.25em] text-ink/60">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your full name"
                  className="w-full border border-forest/20 bg-white px-4 py-3 text-sm placeholder:text-ink/35 focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[0.65rem] font-bold uppercase tracking-[0.25em] text-ink/60">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full border border-forest/20 bg-white px-4 py-3 text-sm placeholder:text-ink/35 focus:border-gold focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-[0.65rem] font-bold uppercase tracking-[0.25em] text-ink/60">
                Message
              </span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="How can we help?"
                className="w-full resize-none border border-forest/20 bg-white px-4 py-3 text-sm placeholder:text-ink/35 focus:border-gold focus:outline-none"
              />
            </label>

            {submitted ? (
              <p className="border border-gold/50 bg-white px-5 py-4 font-display text-lg italic text-forest">
                Thank you — your message has been received. We will be in touch
                shortly.
              </p>
            ) : (
              <button
                type="submit"
                className="w-full bg-gold py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-forest-deep transition hover:bg-gold-light sm:w-auto sm:px-12"
              >
                Send Message
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
