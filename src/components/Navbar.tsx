"use client";

import { useState } from "react";

const links = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#equipment", label: "Equipment" },
  { href: "#membership", label: "Membership" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/40 bg-forest-deep/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70">
            <span className="font-display text-lg leading-none text-gold">R</span>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl tracking-wide text-cream">
              Riverside
            </span>
            <span className="block text-[0.6rem] uppercase tracking-[0.35em] text-gold">
              Tennis Club
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] text-cream/85 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#membership"
            className="border border-gold px-5 py-2 text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold hover:text-forest-deep"
          >
            Join the Club
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          className="text-cream transition hover:text-gold lg:hidden"
        >
          {open ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gold/30 bg-forest-deep px-6 py-5 lg:hidden">
          <div className="flex flex-col items-start gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-[0.18em] text-cream/85 transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#membership"
              onClick={() => setOpen(false)}
              className="mt-1 border border-gold px-5 py-2 text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold hover:text-forest-deep"
            >
              Join the Club
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
