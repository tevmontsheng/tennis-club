import SectionHeading from "./SectionHeading";

const stats = [
  { value: "60+", label: "Years of Heritage" },
  { value: "6", label: "Floodlit Courts" },
  { value: "320+", label: "Active Members" },
  { value: "8", label: "Certified Coaches" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-18 bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Us"
          title="A Club Steeped in Tradition"
          description="Since 1962, Riverside has been a home for the game — a place where generations of players have learned, competed and belonged."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5 leading-relaxed text-ink/80">
            <p>
              Founded in 1962 on the banks of the river, Riverside Tennis Club
              began with three grass courts and a wooden pavilion. Today our
              six floodlit courts sit within grounds that have hosted county
              finals, visiting professionals and countless Sunday mornings
              that stretch lazily into the afternoon.
            </p>
            <p>
              We are proud to remain what we have always been: a
              members&rsquo; club run by people who love the game. Whether you are picking
              up a racquet for the first time or chasing a national ranking,
              you will find a court, a coach and a warm welcome waiting.
            </p>
            <blockquote className="mt-8 border-l-2 border-gold pl-6">
              <p className="font-display text-xl italic leading-relaxed text-forest">
                &ldquo;The clubhouse doors have been open every summer since
                1962 — and every summer, they feel like coming home.&rdquo;
              </p>
              <footer className="mt-3 text-xs uppercase tracking-[0.2em] text-ink/60">
                — Margaret Ellison, Club President
              </footer>
            </blockquote>
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden border border-gold/40 bg-gold/40">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-parchment p-8 text-center md:p-10">
                <dd className="font-display text-4xl text-forest md:text-5xl">
                  {stat.value}
                </dd>
                <dt className="mt-3 text-[0.65rem] uppercase tracking-[0.25em] text-ink/60">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
