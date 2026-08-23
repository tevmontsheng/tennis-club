import BallMark from "./BallMark";
import SectionHeading from "./SectionHeading";

const products = [
  { name: "Racquets", price: "From $120", tone: "from-sage/40" },
  { name: "Court Shoes", price: "From $90", tone: "from-clay/40" },
  { name: "Club Apparel", price: "From $35", tone: "from-forest-soft/60" },
  { name: "Bags & Kit", price: "From $45", tone: "from-gold/35" },
  { name: "Strings & Grips", price: "From $9", tone: "from-sage/30" },
  { name: "Balls & Accessories", price: "From $6", tone: "from-clay/30" },
];

export default function Equipment() {
  return (
    <section
      id="equipment"
      className="scroll-mt-18 bg-forest py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Equipment"
          title="The Pro Shop"
          description="Every item hand-picked by our professionals and tested on our own courts — visit the clubhouse shop or ask us to hold an item for you."
          tone="dark"
        />

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 lg:gap-7">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden border border-cream/15 bg-forest-soft transition duration-300 hover:-translate-y-1 hover:border-gold/50"
            >
              <div
                className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br to-forest-deep md:h-44 ${product.tone}`}
              >
                <BallMark className="h-16 w-16 text-cream/20 transition duration-500 group-hover:rotate-12 group-hover:text-gold/40 md:h-20 md:w-20" />
                <span className="absolute left-4 top-4 h-px w-8 bg-gold/60" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between p-4 md:p-5">
                <h3 className="font-display text-base text-cream md:text-lg">
                  {product.name}
                </h3>
                <span className="ml-3 whitespace-nowrap text-xs uppercase tracking-[0.12em] text-gold">
                  {product.price}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-cream/60">
          Members enjoy <span className="text-gold">10% off</span> everything
          in the pro shop, all year round.
        </p>
      </div>
    </section>
  );
}
