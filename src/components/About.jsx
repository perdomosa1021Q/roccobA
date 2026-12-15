import Section from "./Section.jsx";
import Button from "./Button.jsx";

export default function About() {
  return (
    <Section id="about" index="02" eyebrow="About" title="ROCCOB Agency">
      <div className="grid gap-12 lg:grid-cols-2">
        <div data-reveal className="space-y-6 text-lg leading-relaxed text-paper/75">
          <p>
            ROCCOB Agency designs and builds AI automation, chatbots, and web systems for businesses that want to work
            smarter, not just faster.
          </p>
          <p>
            We combine practical engineering with clear communication. You will always know what we are building, why it
            matters, and how we will measure whether it works.
          </p>
        </div>
        <div data-reveal style={{ "--reveal-delay": "120ms" }} className="relative flex flex-col justify-between overflow-hidden border border-paper/10 bg-paper/[0.02] p-8 md:p-10">
          <span aria-hidden="true" className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-brand" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-brand" />
          <span aria-hidden="true" className="glow-red absolute -right-24 -top-24 h-64 w-64" />
          <span aria-hidden="true" className="relative font-display text-6xl leading-none text-brand">&ldquo;</span>
          <p className="relative mt-2 font-display text-2xl font-bold leading-snug md:text-3xl">
            Every system we build should give your team time back.
          </p>
          <div className="relative mt-10">
            <Button href="#contact" variant="secondary" arrow>Talk to us</Button>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-12 border-t border-paper/10 pt-16 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <figure data-reveal>
          <div className="relative">
          <span aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full border border-brand/40" />
          <div className="relative aspect-[4/5] overflow-hidden border border-paper/10 bg-ink">
            <div className="flex h-full items-center justify-center font-display text-sm uppercase tracking-[0.2em] text-paper/35">
              Founder photo
            </div>
            <img
              src="/founder.jpg"
              alt="Juan Esteban Perdomo Sánchez, founder of ROCCOB Agency"
              width="800"
              height="1000"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.remove();
              }}
              className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 hover:scale-[1.03] hover:grayscale-0"
            />
          </div>
          </div>
          <figcaption className="mt-8">
            <p className="font-display text-xl font-bold">Juan Esteban Perdomo Sánchez</p>
            <p className="mt-1 text-sm uppercase tracking-wider text-brand">Founder, ROCCOB Agency</p>
          </figcaption>
        </figure>

        <div data-reveal style={{ "--reveal-delay": "120ms" }} className="space-y-6">
          <p className="flex items-center gap-4 font-display text-sm uppercase tracking-[0.2em] text-brand">
            <span aria-hidden="true" className="h-px w-10 bg-brand" />
            Our story
          </p>
          <h3 className="font-display text-3xl font-bold leading-tight md:text-4xl">
            Built by a founder who wants to earn his own way.
          </h3>
          <div className="space-y-5 text-lg leading-relaxed text-paper/75">
            <p>
              ROCCOB Agency was founded by Juan Esteban Perdomo Sánchez, a young entrepreneur from Colombia who is
              determined to build his own future and create his own income.
            </p>
            <p>
              He started ROCCOB because he saw how much time businesses lose on work that machines can do. His goal is to
              use AI automation and modern web development to help businesses work smarter, and to grow alongside the
              clients he serves.
            </p>
            <p>
              Every project is a step toward a bigger goal: financial independence, built on real skills, honest work, and
              clear communication.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
