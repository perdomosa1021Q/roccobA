import Section from "./Section.jsx";
import { faqs } from "../data.js";

export default function FAQ() {
  return (
    <Section id="faq" index="03" eyebrow="FAQ" title="Common questions">
      <div data-reveal className="max-w-4xl divide-y divide-paper/10 border-y border-paper/10">
        {faqs.map((faq, index) => (
          <details key={faq.question} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-6 font-display text-lg font-bold transition-colors hover:text-brand md:text-xl">
              <span className="w-8 shrink-0 font-display text-sm font-normal tabular-nums text-paper/35 transition-colors group-open:text-brand">
                0{index + 1}
              </span>
              <span className="flex-1">{faq.question}</span>
              <span
                aria-hidden="true"
                className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-paper/20 transition-colors duration-300 group-open:border-brand group-open:bg-brand"
              >
                <span className="absolute h-px w-3.5 bg-paper" />
                <span className="absolute h-3.5 w-px bg-paper transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
              </span>
            </summary>
            <p className="mt-4 max-w-2xl pl-14 leading-relaxed text-paper/65">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
