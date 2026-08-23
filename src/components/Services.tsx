import SectionHeading from "./SectionHeading";

const services = [
  {
    number: "01",
    title: "Private Coaching",
    description:
      "One-to-one and small-group lessons with certified professionals, tailored precisely to your game and goals.",
  },
  {
    number: "02",
    title: "Group Clinics",
    description:
      "Weekly drills, cardio tennis and tactical clinics for every standard — from rusty returns to match play.",
  },
  {
    number: "03",
    title: "Court Hire",
    description:
      "Six floodlit acrylic courts bookable online up to fourteen days in advance. Free and priority for members.",
  },
  {
    number: "04",
    title: "Leagues & Tournaments",
    description:
      "Internal box leagues, the annual club championships and friendly fixtures against neighbouring clubs.",
  },
  {
    number: "05",
    title: "Junior Academy",
    description:
      "Structured pathways for ages four to eighteen, holiday camps and Saturday morning mini-tennis on the lower courts.",
  },
  {
    number: "06",
    title: "Racquet Stringing",
    description:
      "Professional restringing within forty-eight hours, with a curated range of strings tested on site by our pros.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-18 bg-parchment py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="Everything a Player Needs"
          description="From your first lesson to finals day, our professional team is on hand to look after every part of your game."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group border border-gold/25 bg-white/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg"
            >
              <span className="font-display text-4xl text-gold/40 transition group-hover:text-gold/70">
                {service.number}
              </span>
              <h3 className="mt-5 font-display text-xl text-forest-deep">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-sm italic text-ink/60">
          Not sure where to start?{" "}
          <a href="#contact" className="text-gold underline-offset-4 transition hover:underline">
            Speak to our head coach
          </a>{" "}
          and we will find the right session for you.
        </p>
      </div>
    </section>
  );
}
