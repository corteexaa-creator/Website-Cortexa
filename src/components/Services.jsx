import { site, services } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Icon from "./Icons.jsx";
import SpotlightCard from "./SpotlightCard.jsx";

export default function Services() {
  return (
    <Section id="services" data={services} ctaHref="#contact">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s, i) => (
          <Reveal
            key={s.title}
            delay={i * 70}
            className={`h-full ${i === services.items.length - 1 && services.items.length % 3 === 1 ? "lg:col-start-2" : ""}`}
          >
            <SpotlightCard className="flex h-full flex-col p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-soft">
                <Icon name={s.icon} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.description}</p>
              <p className="mt-auto border-t border-white/10 pt-4 text-sm text-zinc-200 [&]:mt-5">
                <span className="mr-1.5 text-accent-soft">Outcome:</span>
                {s.outcome}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
