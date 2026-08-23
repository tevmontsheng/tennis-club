import SectionHeading from "./SectionHeading";

const photos = [
  { caption: "The Centre Court", tone: "from-sage/50 to-forest/30" },
  { caption: "Clay Practice Courts", tone: "from-clay/50 to-clay/15" },
  { caption: "Floodlit Evenings", tone: "from-forest-soft to-forest-deep/70" },
  { caption: "Finals Day, Every September", tone: "from-gold/40 to-gold/10" },
  { caption: "The Clubhouse Terrace", tone: "from-sage/30 to-parchment" },
  { caption: "Junior Academy Mornings", tone: "from-forest-soft to-sage/20" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-18 bg-white py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Life at Riverside"
          description="A glimpse of the courts, the clubhouse and the people who make our club what it is."
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {photos.map((photo) => (
            <figure
              key={photo.caption}
              className="group relative aspect-[4/3] overflow-hidden ring-1 ring-forest/10"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br transition duration-500 group-hover:scale-105 ${photo.tone}`}
              >
                <span
                  className="absolute right-4 top-4 h-1.5 w-1.5 rotate-45 bg-white/40"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/75 to-transparent p-4 pt-10">
                <span className="font-display text-sm italic text-cream md:text-base">
                  {photo.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center text-xs uppercase tracking-[0.2em] text-ink/40">
          Placeholder tiles — drop your club photographs into /public to replace them
        </p>
      </div>
    </section>
  );
}
