import Section from "./Section.jsx";
import { faqs } from "../data.js";

export default function FAQ() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Common questions">
      <div className="max-w-3xl divide-y divide-paper/10 border-y border-paper/10">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold transition-colors hover:text-brand">
              {faq.question}
              <span aria-hidden="true" className="text-2xl leading-none text-brand transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-4 leading-relaxed text-paper/65">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
