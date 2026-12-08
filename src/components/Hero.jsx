import { site, hero } from "../data/content.js";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero({ canvas = null }) {
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 500], [1, 0]);
  const lift = useTransform(scrollY, [0, 500], [0, -60]);
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-20">
      {/* soft glow + grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(139,92,246,0.22), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at top, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at top, black 20%, transparent 70%)",
        }}
      />

      {canvas}
      {/* keeps headline readable over the 3D layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 45% 40% at 50% 46%, rgba(8,8,10,0.78), transparent 100%)" }}
      />

      <motion.div style={{ opacity: fade, y: lift }} className="container-x text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-medium text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
            {hero.badge}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mx-auto mt-6 max-w-4xl text-gradient text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-xl text-base font-medium text-zinc-100 sm:text-lg">{hero.subtitle}</p>
        </Reveal>

        <Reveal delay={240} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={site.bookingUrl}>{hero.primaryCta}</Button>
          <Button href="#services" variant="secondary">
            {hero.secondaryCta}
          </Button>
        </Reveal>
      </motion.div>

      {/* services strip: lives outside the fading hero block so scroll effects never hide it */}
      <Reveal delay={320} className="container-x relative z-10 mt-10 sm:mt-12">
        <ul
          className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-white/10 bg-ink-950/85 px-6 py-3 backdrop-blur-md"
          aria-label="What we do"
        >
          {hero.trustLine.split("·").map((t) => t.trim()).filter(Boolean).map((t, i) => (
            <li key={t} className="flex items-center gap-3 text-sm font-medium text-white">
              {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-soft" />}
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
