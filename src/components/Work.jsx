import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { work } from "../data/content.js";
import { projectHref } from "../hooks/useHashRoute.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

const OPEN_MS = 750; // how long the door swings before we walk through

// One door. The doorway (arched frame) shows a lit room in the project's colour;
// the door leaf hinges on its left edge and swings open on hover/focus, and all
// the way on click, right before navigating to that project's tour page.
function Door({ item, index, active, dimmed, onEnter }) {
  const reduce = useReducedMotion();
  const [peek, setPeek] = useState(false);
  const opening = active;

  const angle = opening ? -112 : peek && !reduce ? -26 : 0;

  return (
    <Reveal delay={index * 120}>
      <a
        href={projectHref(item.slug)}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
          e.preventDefault();
          onEnter(item);
        }}
        onMouseEnter={() => setPeek(true)}
        onMouseLeave={() => setPeek(false)}
        onFocus={() => setPeek(true)}
        onBlur={() => setPeek(false)}
        aria-label={`Open the tour: ${item.title}`}
        className="group block text-center outline-none transition-opacity duration-500"
        style={{ opacity: dimmed ? 0.25 : 1 }}
      >
        {/* doorway */}
        <div
          className="relative mx-auto aspect-[3/5] w-full max-w-[260px] rounded-t-[999px] rounded-b-md p-[7px] transition-shadow duration-500 group-focus-visible:ring-2 group-focus-visible:ring-accent-soft"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))",
            boxShadow: peek || opening ? `0 0 80px -12px ${item.color}99` : "0 0 0 transparent",
            perspective: "1100px",
          }}
        >
          {/* the room behind the door */}
          <div
            className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-sm"
            style={{
              background: `radial-gradient(120% 80% at 50% 100%, ${item.color}, ${item.color}33 45%, #08080a 80%)`,
            }}
          >
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
              animate={{ opacity: peek || opening ? 1 : 0, scale: opening ? 1.15 : 1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
                {item.industry}
              </span>
              <span className="mt-2 text-sm font-semibold leading-snug text-white drop-shadow">
                Step inside
              </span>
            </motion.div>
            {/* light spilling onto the floor */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4"
              style={{ background: `linear-gradient(0deg, ${item.color}66, transparent)` }}
            />
          </div>

          {/* the door leaf */}
          <motion.div
            className="absolute inset-[7px] rounded-t-[999px] rounded-b-sm border border-white/10"
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              background:
                "linear-gradient(135deg, #1d1d28 0%, #111118 55%, #0d0d12 100%)",
              backfaceVisibility: "hidden",
              boxShadow: "inset 0 0 40px rgba(0,0,0,0.5)",
            }}
            animate={{ rotateY: reduce ? 0 : angle }}
            transition={{
              type: "spring",
              stiffness: opening ? 70 : 130,
              damping: opening ? 16 : 18,
            }}
          >
            {/* panel inlays */}
            <div className="absolute inset-x-[14%] top-[10%] h-[38%] rounded-t-[999px] rounded-b-md border border-white/[0.07]" />
            <div className="absolute inset-x-[14%] bottom-[8%] h-[36%] rounded-md border border-white/[0.07]" />
            {/* number plaque */}
            <div
              className="absolute left-1/2 top-[44%] -translate-x-1/2 rounded-full border px-3 py-0.5 text-xs font-semibold tabular-nums"
              style={{ borderColor: `${item.color}88`, color: item.color, background: "#0d0d12" }}
            >
              0{index + 1}
            </div>
            {/* handle */}
            <div
              className="absolute right-[10%] top-[56%] h-8 w-2 rounded-full"
              style={{ background: item.color, boxShadow: `0 0 14px ${item.color}` }}
            />
          </motion.div>
        </div>

        {/* label under the door */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: item.color }}>
            {item.industry}
          </p>
          <h3 className="mx-auto mt-2 max-w-[16rem] text-base font-semibold leading-snug text-white">
            {item.title}
          </h3>
          <p className="mx-auto mt-2 max-w-[16rem] text-sm text-zinc-400">{item.short}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition-all group-hover:gap-2.5">
            Open the tour <span aria-hidden>→</span>
          </span>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  const reduce = useReducedMotion();
  const [openSlug, setOpenSlug] = useState(null);
  const timer = useRef(null);

  const enter = (item) => {
    if (openSlug) return;
    if (reduce) {
      window.location.hash = projectHref(item.slug);
      return;
    }
    setOpenSlug(item.slug);
    timer.current = setTimeout(() => {
      window.location.hash = projectHref(item.slug);
      setOpenSlug(null);
    }, OPEN_MS);
  };

  const cols = work.items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <Section id="work" data={work} ctaHref="#contact" alt>
      <div className={`grid gap-x-6 gap-y-14 sm:grid-cols-2 ${cols}`}>
        {work.items.map((item, i) => (
          <Door
            key={item.slug}
            item={item}
            index={i}
            active={openSlug === item.slug}
            dimmed={openSlug && openSlug !== item.slug}
            onEnter={enter}
          />
        ))}
      </div>
    </Section>
  );
}
