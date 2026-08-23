const explore = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#equipment", label: "Equipment" },
  { href: "#membership", label: "Membership" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-cream/65">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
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
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              A heritage members&rsquo; club on the river banks, welcoming
              players of every age and standard since 1962.
            </p>
            <div className="mt-6 flex gap-5 text-xs uppercase tracking-[0.18em]">
              {["Instagram", "Facebook", "X"].map((social) => (
                <a key={social} href="#top" className="transition hover:text-gold">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <nav>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Find Us
            </h3>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed">
              <p>
                14 Riverside Gardens
                <br />
                Fairwater, RT7 2QN
              </p>
              <p>(555) 014-1962</p>
              <p>hello@riversidetennis.club</p>
            </address>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Court Hours
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              <li>Mon – Fri · 7 am – 10 pm</li>
              <li>Saturday · 8 am – 8 pm</li>
              <li>Sunday · 8 am – 8 pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-7 text-xs tracking-wide sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Riverside Tennis Club. All rights reserved.</p>
          <p className="flex gap-6">
            <a href="#top" className="transition hover:text-gold">
              Privacy Policy
            </a>
            <a href="#top" className="transition hover:text-gold">
              Terms of Membership
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
