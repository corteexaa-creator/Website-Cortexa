import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { site, about } from "../data/content.js";
import Section from "./Section.jsx";
import { LinkedInIcon, GitHubIcon } from "./Icons.jsx";

const TABS = [
  { id: "summary", label: "Summary", file: "summary.md" },
  { id: "expertise", label: "Expertise", file: "expertise.md" },
  { id: "approach", label: "Approach", file: "approach.md" },
];
const EASE = [0.16, 1, 0.3, 1];

function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
}

function Panel({ id, f }) {
  if (id === "summary") {
    return (
      <div className="space-y-3">
        {f.summary.map((line, k) => (
          <p key={k} className={k === 0 ? "text-lg font-semibold text-white" : "leading-relaxed text-zinc-300"}>
            {line}
          </p>
        ))}
      </div>
    );
  }
  if (id === "expertise") {
    return (
      <div>
        <ul className="space-y-3.5">
          {f.expertise.map((x) => (
            <li key={x.title} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft shadow-[0_0_8px_#a78bfa]" />
              <p className="text-sm leading-relaxed text-zinc-400">
                <span className="font-semibold text-white">{x.title}. </span>
                {x.text}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {f.tools.map((t) => (
            <span key={t} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-zinc-300">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <ol className="space-y-4">
      {f.approach.map((a, k) => (
        <li key={a} className="flex items-start gap-3">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/50 text-xs font-semibold tabular-nums text-accent-soft">
            {k + 1}
          </span>
          <span className="leading-relaxed text-zinc-300">{a}</span>
        </li>
      ))}
    </ol>
  );
}

// One founder, presented as a resume inside a browser-style window with tabs.
function Resume({ f, index }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true); // gently flips through tabs until the visitor takes over
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (reduce || !auto || hover || !inView) return;
    const t = setInterval(() => setTab((x) => (x + 1) % TABS.length), 5200);
    return () => clearInterval(t);
  }, [reduce, auto, hover, inView]);

  const pick = (i) => {
    setAuto(false);
    setTab(i);
  };

  const tilt = index % 2 === 0 ? -5 : 5;

  return (
    <motion.article
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={reduce ? false : { opacity: 0, y: 90, rotate: tilt, scale: 0.94 }}
      animate={inView || reduce ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : undefined}
      transition={{ duration: 1, delay: index * 0.18, ease: EASE }}
      className="group relative h-full"
    >
      {/* glow behind the window */}
      <div
        aria-hidden="true"
        className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/40 via-white/[0.06] to-transparent opacity-70 blur-[1px] transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 backdrop-blur-[12px]">
        {/* window chrome: dots + tabs */}
        <div className="flex items-end gap-3 border-b border-white/[0.08] bg-black/30 px-4 pt-3">
          <div className="mb-3 flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div role="tablist" aria-label={`${f.name} resume`} className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
            {TABS.map((t, i) => {
              const active = tab === i;
              return (
                <motion.button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => pick(i)}
                  initial={reduce ? false : { opacity: 0, y: -14 }}
                  animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.6, delay: index * 0.18 + 0.5 + i * 0.12, ease: EASE }}
                  className={`relative shrink-0 rounded-t-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`tab-bg-${index}`}
                      className="absolute inset-0 rounded-t-lg border border-b-0 border-white/10 bg-ink-900"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.file}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* resume header */}
        <div className="flex items-center gap-4 px-6 pt-6">
          {f.photo ? (
            <img src={f.photo} alt={f.name} className="h-16 w-16 rounded-2xl object-cover ring-2 ring-accent/40" />
          ) : (
            <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-deep text-xl font-bold text-white shadow-[0_0_30px_-4px_rgba(139,92,246,0.7)]">
              {initials(f.name)}
            </div>
          )}
          <div className="min-w-0">
            <h3 className="truncate text-xl font-bold text-white">{f.name}</h3>
            <p className="text-sm text-accent-soft">{f.role}</p>
          </div>
        </div>
        <div className="mx-6 mt-5 h-px bg-gradient-to-r from-accent/50 via-white/10 to-transparent" />

        {/* tab content */}
        <div className="relative min-h-[17rem] flex-1 px-6 py-6" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={TABS[tab].id}
              initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <Panel id={TABS[tab].id} f={f} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* footer: links + progress */}
        <div className="flex items-center justify-between border-t border-white/[0.08] px-6 py-4">
          <div className="flex gap-3 text-zinc-400">
            <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`} className="transition hover:text-white">
              <LinkedInIcon />
            </a>
            <a href={f.github} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on GitHub`} className="transition hover:text-white">
              <GitHubIcon />
            </a>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {TABS.map((t, i) => (
              <span
                key={t.id}
                className={`h-1 rounded-full transition-all duration-500 ${tab === i ? "w-6 bg-accent-soft" : "w-2 bg-white/15"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function About() {
  return (
    <Section id="about" data={about} bookingUrl={site.bookingUrl}>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {about.founders.map((f, i) => (
          <Resume key={f.name + i} f={f} index={i} />
        ))}
      </div>
    </Section>
  );
}
