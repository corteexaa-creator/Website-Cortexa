import { work } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";
import Icon from "./Icons.jsx";

function Row({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-accent-soft">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-zinc-300">{children}</dd>
    </div>
  );
}

export default function Work() {
  return (
    <Section id="work" data={work} ctaHref="#contact" alt>
      <div className="grid gap-5 lg:grid-cols-3">
        {work.items.map((w, i) => (
          <Reveal key={w.title} delay={i * 80} className="h-full">
            <article className="card card-hover flex h-full flex-col p-6">
              <span className="w-fit rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-soft">
                {w.label}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{w.title}</h3>

              <dl className="mt-5 space-y-4">
                <Row label="Problem">{w.problem}</Row>
                <Row label="Solution">{w.solution}</Row>
                <Row label="Tech">
                  <span className="flex flex-wrap gap-1.5">
                    {w.tech.map((t) => (
                      <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </span>
                </Row>
                <Row label="Result">{w.result}</Row>
              </dl>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button href={w.demoUrl} size="sm">
                  Live demo <Icon name="external" size={16} />
                </Button>
                <Button href={w.videoUrl} size="sm" variant="secondary">
                  <Icon name="play" size={16} /> Watch video
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
