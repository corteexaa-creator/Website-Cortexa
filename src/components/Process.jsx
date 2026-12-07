import { site, process } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Process() {
  return (
    <Section id="process" data={process} bookingUrl={site.bookingUrl}>
      <ol className="relative mx-auto max-w-3xl">
        {/* vertical timeline line */}
        <span
          aria-hidden="true"
          className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent"
        />
        {process.steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 90} className="relative pb-10 pl-16 last:pb-0">
            <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-accent/50 bg-ink-950 text-sm font-semibold text-accent-soft">
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-1.5 text-zinc-400">{s.description}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
