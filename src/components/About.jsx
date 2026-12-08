import { site, about } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Icon, { LinkedInIcon, GitHubIcon } from "./Icons.jsx";
import SpotlightCard from "./SpotlightCard.jsx";

export default function About() {
  return (
    <Section id="about" data={about} bookingUrl={site.bookingUrl}>
      <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
        {about.founders.map((f, i) => (
          <Reveal key={f.name + i} delay={i * 100} className="h-full">
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center gap-4">
                {f.photo ? (
                  <img src={f.photo} alt={f.name} className="h-20 w-20 rounded-2xl object-cover" />
                ) : (
                  // Photo placeholder
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent/30 to-white/5 text-zinc-300">
                    <Icon name="user" size={32} />
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-semibold text-white">{f.name}</h3>
                  <p className="text-sm text-accent-soft">{f.role}</p>
                </div>
              </div>

              <div className="mt-5 space-y-2 text-sm leading-relaxed text-zinc-400">
                {f.bio.map((line, k) => (
                  <p key={k} className={k === 0 ? "font-medium text-white" : ""}>
                    {line}
                  </p>
                ))}
              </div>

              <div className="mt-5 flex gap-3 text-zinc-400">
                <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`} className="transition hover:text-white">
                  <LinkedInIcon />
                </a>
                <a href={f.github} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on GitHub`} className="transition hover:text-white">
                  <GitHubIcon />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
