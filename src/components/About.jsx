import Section from "./Section.jsx";
import Button from "./Button.jsx";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="ROCCOB Agency">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6 text-lg leading-relaxed text-paper/75">
          <p>
            ROCCOB Agency designs and builds AI automation, chatbots, and web systems for businesses that want to work
            smarter, not just faster.
          </p>
          <p>
            We combine practical engineering with clear communication. You will always know what we are building, why it
            matters, and how we will measure whether it works.
          </p>
        </div>
        <div className="flex flex-col justify-between border border-paper/10 bg-paper/[0.02] p-8">
          <p className="font-display text-2xl font-bold leading-snug">
            Every system we build should give your team time back.
          </p>
          <div className="mt-10">
            <Button href="#contact" variant="secondary">Talk to us</Button>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-12 border-t border-paper/10 pt-16 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <figure>
          <div className="relative aspect-[4/5] overflow-hidden border border-paper/10 bg-paper/[0.03]">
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
              className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
            />
          </div>
          <figcaption className="mt-5">
            <p className="font-display text-xl font-bold">Juan Esteban Perdomo Sánchez</p>
            <p className="mt-1 text-sm uppercase tracking-wider text-brand">Founder, ROCCOB Agency</p>
          </figcaption>
        </figure>

        <div className="space-y-6">
          <p className="font-display text-sm uppercase tracking-[0.2em] text-brand">Our story</p>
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
