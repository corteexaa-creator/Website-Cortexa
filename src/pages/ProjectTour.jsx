import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { work, site } from "../data/content.js";
import { projectHref } from "../hooks/useHashRoute.js";
import Reveal from "../components/Reveal.jsx";
import Button from "../components/Button.jsx";
import Icon from "../components/Icons.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";

const ROOMS = [
  { id: "lobby", label: "Lobby" },
  { id: "problem", label: "The Problem" },
  { id: "solution", label: "The Solution" },
  { id: "how", label: "How It Works" },
  { id: "tech", label: "Under the Hood" },
  // { id: "results", label: "Results" },
];

function RoomHeading({ n, label, title, color }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-widest" style={{ color }}>
        Room {String(n).padStart(2, "0")} · {label}
      </p>
      <h2 className="text-gradient mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </Reveal>
  );
}

function Room({ id, children }) {
  return (
    <section id={`room-${id}`} data-room={id} className="scroll-mt-32 py-14 sm:py-20">
      {children}
    </section>
  );
}

export default function ProjectTour({ slug }) {
  const reduce = useReducedMotion();
  const idx = work.items.findIndex((w) => w.slug === slug);
  const item = work.items[idx];
  const next = work.items[(idx + 1) % work.items.length];

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState("lobby");

  // always start a tour at the entrance
  useEffect(() => {
    window.scrollTo(0, 0);
    setActive("lobby");
  }, [slug]);

  // highlight the room currently in view
  useEffect(() => {
    const els = document.querySelectorAll("[data-room]");
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.dataset.room);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slug]);

  if (!item) {
    return (
      <main className="container-x grid min-h-screen place-items-center text-center">
        <div>
          <h1 className="text-3xl font-bold text-white">That door doesn't lead anywhere</h1>
          <p className="mt-3 text-zinc-400">We couldn't find that project.</p>
          <Button href="#work" className="mt-6">← Back to all projects</Button>
        </div>
      </main>
    );
  }

  const c = item.color;
  const goRoom = (id) => {
    const el = document.getElementById(`room-${id}`);
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <main key={slug}>
      {/* scroll progress */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
        style={{ scaleX: progress, background: c }}
        aria-hidden
      />

      {/* light from the opened door fades out as you arrive */}
      {!reduce && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[55]"
          style={{ background: `radial-gradient(80% 70% at 50% 100%, ${c}, ${c}55 50%, #fff0)` }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          aria-hidden
        />
      )}

      {/* LOBBY / hero */}
      <header data-room="lobby" id="room-lobby" className="relative overflow-hidden pt-32 pb-12 sm:pt-40">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-40"
          style={{ background: `radial-gradient(60% 100% at 50% 0%, ${c}55, transparent 70%)` }}
          aria-hidden
        />
        <div className="container-x relative">
          <a href="#work" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
            <span aria-hidden>←</span> All projects
          </a>
          <Reveal className="mt-8 max-w-3xl">
            <span
              className="inline-block rounded-full border px-3 py-1 text-xs font-medium"
              style={{ borderColor: `${c}66`, background: `${c}1a`, color: c }}
            >
              {item.label} · {item.industry}
            </span>
            <h1 className="text-gradient mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              {item.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-300">{item.overview}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={item.demoUrl}>
                Live demo <Icon name="external" size={16} />
              </Button>
              <Button href={item.videoUrl} variant="secondary">
                <Icon name="play" size={16} /> Watch video
              </Button>
            </div>
          </Reveal>
        </div>
      </header>

      {/* room navigation */}
      <nav
        aria-label="Tour rooms"
        className="sticky top-16 z-40 border-y border-white/[0.08] bg-ink-950/70 backdrop-blur-[12px]"
      >
        <div className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {ROOMS.map((r, i) => (
            <button
              key={r.id}
              onClick={() => goRoom(r.id)}
              aria-current={active === r.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition ${
                active === r.id ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
              style={active === r.id ? { background: `${c}2e`, boxShadow: `inset 0 0 0 1px ${c}66` } : undefined}
            >
              <span className="mr-1.5 tabular-nums opacity-60">{i + 1}</span>
              {r.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="container-x">
        {/* PROBLEM */}
        <Room id="problem">
          <RoomHeading n={1} label="The Problem" title={item.problem} color={c} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {item.painPoints.map((p, i) => (
              <Reveal key={p} delay={i * 100} as="li" className="list-none">
                <div className="card h-full p-6">
                  <span className="text-2xl font-bold tabular-nums" style={{ color: c }}>
                    0{i + 1}
                  </span>
                  <p className="mt-3 leading-relaxed text-zinc-300">{p}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Room>

        {/* SOLUTION */}
        <Room id="solution">
          <RoomHeading n={2} label="The Solution" title={item.solution} color={c} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {item.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <SpotlightCard className="h-full p-6">
                  <h3 className="flex items-center gap-2.5 text-lg font-semibold text-white">
                    <span className="h-2 w-2 rounded-full" style={{ background: c, boxShadow: `0 0 10px ${c}` }} />
                    {f.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-zinc-400">{f.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Room>

        {/* HOW IT WORKS */}
        <Room id="how">
          <RoomHeading n={3} label="How It Works" title="From first message to finished job" color={c} />
          <ol className="relative mt-12 max-w-2xl space-y-8 border-l border-white/10 pl-8">
            {item.flow.map((s, i) => (
              <Reveal key={s.title} delay={i * 100} as="li" className="relative list-none">
                <span
                  className="absolute -left-[46px] grid h-9 w-9 place-items-center rounded-full border text-sm font-semibold tabular-nums"
                  style={{ borderColor: `${c}88`, background: "#0d0d12", color: c }}
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-zinc-400">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </Room>

        {/* TECH */}
        <Room id="tech">
          <RoomHeading n={4} label="Under the Hood" title="What it's built with" color={c} />
          <Reveal className="mt-10 flex flex-wrap gap-3">
            {item.tech.map((t) => (
              <span key={t} className="card px-5 py-3 text-base font-medium text-white">
                {t}
              </span>
            ))}
          </Reveal>
        </Room>

        {/* RESULTS (hidden)
        <Room id="results">
          <RoomHeading n={5} label="Results" title="What this build is designed to deliver" color={c} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {item.results.map((r, i) => (
              <Reveal key={r.label} delay={i * 100}>
                <div className="card h-full p-6 text-center">
                  <p className="text-4xl font-bold" style={{ color: c }}>{r.value}</p>
                  <p className="mt-2 text-sm text-zinc-400">{r.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            This is a demonstration build, so figures are targets rather than client results.
          </p>
        </Room>
        */}
      </div>

      {/* NEXT DOOR */}
      <section className="border-t border-white/[0.08] bg-ink-900/50 py-16 sm:py-24">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-soft">Keep exploring</p>
            <h2 className="text-gradient mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Another door is waiting
            </h2>
            <a
              href={projectHref(next.slug)}
              className="spot-card mt-8 block p-6"
              style={{ borderColor: `${next.color}55` }}
            >
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: next.color }}>
                Next · {next.industry}
              </span>
              <span className="mt-2 block text-xl font-semibold text-white">{next.title}</span>
              <span className="mt-1 block text-sm text-zinc-400">{next.short}</span>
              <span className="mt-4 inline-block text-sm font-medium text-accent-soft">Walk through →</span>
            </a>
            <a href="#work" className="mt-5 inline-block text-sm text-zinc-400 transition hover:text-white">
              ← Back to all projects
            </a>
          </Reveal>

          <Reveal delay={120} className="card p-8 text-center">
            <h3 className="text-2xl font-semibold text-white">Want something like this for your business?</h3>
            <p className="mt-3 text-zinc-400">Book a free call and we'll talk through what it would look like for you.</p>
            <Button href={site.bookingUrl} className="mt-6">Book a Free Call</Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
