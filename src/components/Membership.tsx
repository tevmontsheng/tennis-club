import SectionHeading from "./SectionHeading";

const tiers = [
  {
    name: "Junior",
    price: "$20",
    period: "per month",
    features: [
      "All junior academy group sessions",
      "Free court hire before 4 pm",
      "Entry to club nights & fun days",
      "10% pro shop discount",
    ],
    featured: false,
  },
  {
    name: "Adult",
    price: "$45",
    period: "per month",
    features: [
      "Unlimited court bookings",
      "League & tournament entry",
      "One free private taster lesson",
      "Four guest passes each year",
      "10% pro shop discount",
    ],
    featured: true,
  },
  {
    name: "Family",
    price: "$85",
    period: "per month",
    features: [
      "Two adults plus all children",
      "Everything included in Adult",
      "Free family coaching clinic monthly",
      "Priority booking for finals day seating",
    ],
    featured: false,
  },
];

export default function Membership() {
  return (
    <section id="membership" className="scroll-mt-18 bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Membership"
          title="Join the Riverside Family"
          description="Simple annual memberships with no joining fee — cancel any time after your first three months."
        />

        <div className="grid gap-8 pt-4 md:grid-cols-3 md:gap-6 lg:gap-8">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative border p-9 ${
                tier.featured
                  ? "border-gold bg-forest shadow-xl md:-translate-y-3"
                  : "border-gold/30 bg-white/70"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gold px-4 py-1 text-[0.6rem] font-bold uppercase tracking-[0.25em] text-forest-deep">
                  Most Popular
                </span>
              )}

              <h3
                className={`text-center font-display text-2xl ${
                  tier.featured ? "text-cream" : "text-forest-deep"
                }`}
              >
                {tier.name}
              </h3>
              <p className="mt-4 text-center">
                <span
                  className={`font-display text-5xl ${
                    tier.featured ? "text-gold-light" : "text-gold"
                  }`}
                >
                  {tier.price}
                </span>
                <span
                  className={`ml-2 text-xs uppercase tracking-[0.15em] ${
                    tier.featured ? "text-cream/60" : "text-ink/50"
                  }`}
                >
                  {tier.period}
                </span>
              </p>

              <ul className="mt-8 space-y-3.5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-3 text-sm leading-relaxed ${
                      tier.featured ? "text-cream/85" : "text-ink/75"
                    }`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="mt-0.5 shrink-0 text-gold"
                      aria-hidden="true"
                    >
                      <path d="M4 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-9 block py-3 text-center text-xs uppercase tracking-[0.22em] transition ${
                  tier.featured
                    ? "bg-gold text-forest-deep hover:bg-gold-light"
                    : "border border-forest/40 text-forest hover:border-gold hover:bg-gold hover:text-forest-deep"
                }`}
              >
                Join Now
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
