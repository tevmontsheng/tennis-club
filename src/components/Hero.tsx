import BallMark from "./BallMark";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-forest"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-8 top-24 bottom-0 border-x border-cream/10 md:inset-x-16" />
        <div className="absolute inset-x-8 top-[38%] border-t border-cream/10 md:inset-x-16" />
        <div className="absolute inset-x-8 bottom-[16%] border-t border-cream/10 md:inset-x-16" />
        <div className="absolute bottom-0 left-1/2 top-24 w-px -translate-x-1/2 bg-cream/10" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-sage/10 blur-3xl" />
      </div>

      <BallMark className="absolute -bottom-12 -right-12 h-72 w-72 rotate-12 text-gold/10 lg:h-[26rem] lg:w-[26rem]" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-24 pt-32 text-center">
        <p className="mb-7 flex items-center justify-center gap-4 text-[0.65rem] uppercase tracking-[0.4em] text-gold">
          <span className="hidden h-px w-10 bg-gold/60 sm:block" />
          Est. 1962 · Members&rsquo; Tennis Club
          <span className="hidden h-px w-10 bg-gold/60 sm:block" />
        </p>

        <h1 className="font-display text-5xl leading-[1.15] text-cream md:text-6xl lg:text-7xl">
          Where Tradition Meets
          <br />
          <em className="text-gold-light">the Game</em> We Love
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-cream/75 md:text-lg">
          Six immaculate floodlit courts, a heritage clubhouse and a coaching
          programme for every age — welcome to Riverside, where the game is
          played the way it was meant to be.
        </p>

        <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="w-full bg-gold px-9 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-forest-deep transition hover:bg-gold-light sm:w-auto"
          >
            Book a Court
          </a>
          <a
            href="#membership"
            className="w-full border border-cream/40 px-9 py-3.5 text-xs uppercase tracking-[0.22em] text-cream transition hover:border-gold hover:text-gold sm:w-auto"
          >
            Explore Membership
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to About Us"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold/80 transition hover:text-gold"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M5 9l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
