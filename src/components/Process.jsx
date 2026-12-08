import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { site, process } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Icon from "./Icons.jsx";

// ---- journey map geometry (SVG user units, viewBox 1000 x 1200) -------------
const VB_W = 1000;
const VB_H = 1200;
const ROAD =
  "M500 30 C500 110 360 120 360 230 C360 350 640 370 640 490 C640 610 360 630 360 750 C360 870 640 890 640 1010 C640 1090 500 1100 500 1170";
const STOPS = [
  { x: 360, y: 230, icon: "compass", side: "left" },
  { x: 640, y: 490, icon: "calendar", side: "right" },
  { x: 360, y: 750, icon: "app", side: "left" },
  { x: 640, y: 1010, icon: "shield", side: "right" },
];
const pctX = (x) => `${(x / VB_W) * 100}%`;
const pctY = (y) => `${(y / VB_H) * 100}%`;

// teardrop map pin whose tip sits exactly on the road
function Pin({ n, icon, active }) {
  return (
    <div className="relative -translate-x-1/2 -translate-y-full">
      <div
        className={`grid h-12 w-12 rotate-45 place-items-center rounded-full rounded-br-none border-2 transition-all duration-500 ${
          active
            ? "scale-110 border-accent-soft bg-accent shadow-[0_0_30px_4px_rgba(139,92,246,0.55)]"
            : "border-white/20 bg-ink-800"
        }`}
      >
        <span className="-rotate-45 text-white">
          <Icon name={icon} size={20} />
        </span>
      </div>
      <span
        className={`absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold tabular-nums transition-colors duration-500 ${
          active ? "bg-white text-ink-950" : "bg-ink-700 text-zinc-400"
        }`}
      >
        {n}
      </span>
    </div>
  );
}

function StopCard({ i, step, milestone, active, align = "left" }) {
  return (
    <div
      className={`rounded-2xl border p-4 backdrop-blur-[10px] transition-all duration-500 ${
        active
          ? "border-accent/50 bg-accent/[0.08] shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)]"
          : "border-white/[0.08] bg-white/[0.03]"
      } ${align === "right" ? "text-right" : ""}`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest text-accent-soft">Stop {i + 1}</p>
      <h3 className="mt-1 text-base font-semibold text-white">{step.title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{step.description}</p>
      <p
        className={`mt-3 flex items-start gap-1.5 border-t border-white/[0.08] pt-3 text-xs text-zinc-300 ${
          align === "right" ? "flex-row-reverse" : ""
        }`}
      >
        <Icon name="flag" size={14} className="mt-0.5 shrink-0 text-accent-soft" />
        <span>{milestone}</span>
      </p>
    </div>
  );
}

export default function Process() {
  const reduce = useReducedMotion();
  const mapRef = useRef(null);
  const listRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);
  const dotMobileRef = useRef(null);
  const itemRefs = useRef([]);
  const [activeCount, setActiveCount] = useState(reduce ? STOPS.length : 0);
  // fraction of road length at which each stop is reached; refined once measured
  const desktopFrac = useRef([0.19, 0.4, 0.62, 0.84]);
  const mobileFrac = useRef([0.1, 0.35, 0.6, 0.85]);
  const wide = useRef(true);

  // one scroll tracker per layout (only one is visible at a time)
  const desk = useScroll({ target: mapRef, offset: ["start 75%", "end 55%"] });
  const mob = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const deskP = useSpring(desk.scrollYProgress, { stiffness: 90, damping: 28, mass: 0.6 });
  const mobP = useSpring(mob.scrollYProgress, { stiffness: 90, damping: 28, mass: 0.6 });

  // measure where each stop sits along the road / the mobile list
  useEffect(() => {
    const measure = () => {
      wide.current = window.matchMedia("(min-width: 768px)").matches;
      const path = pathRef.current;
      if (path) {
        try {
          const total = path.getTotalLength();
          desktopFrac.current = STOPS.map((s) => {
            for (let l = 0; l <= total; l += 4) if (path.getPointAtLength(l).y >= s.y) return l / total;
            return 1;
          });
        } catch {
          /* keep defaults */
        }
      }
      const list = listRef.current;
      if (list && list.offsetHeight) {
        const top = list.getBoundingClientRect().top;
        mobileFrac.current = itemRefs.current.map((el) =>
          el ? (el.getBoundingClientRect().top - top + 20) / list.offsetHeight : 0
        );
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const update = (p, isDesktop) => {
    if (isDesktop !== wide.current) return;
    const fr = isDesktop ? desktopFrac.current : mobileFrac.current;
    const n = fr.filter((f) => p >= f - 0.01).length;
    setActiveCount((c) => (c === n ? c : n));
    if (isDesktop) {
      const path = pathRef.current;
      const dot = dotRef.current;
      if (path && dot) {
        const pt = path.getPointAtLength(Math.min(1, Math.max(0, p)) * path.getTotalLength());
        dot.style.left = pctX(pt.x);
        dot.style.top = pctY(pt.y);
      }
    } else if (dotMobileRef.current) {
      dotMobileRef.current.style.top = `${Math.min(1, Math.max(0, p)) * 100}%`;
    }
  };
  useMotionValueEvent(deskP, "change", (p) => !reduce && update(p, true));
  useMotionValueEvent(mobP, "change", (p) => !reduce && update(p, false));

  const done = activeCount >= STOPS.length;

  return (
    <Section id="process" data={process} bookingUrl={site.bookingUrl}>
      {/* ===================== DESKTOP / TABLET: the map ===================== */}
      <div className="hidden md:block">
        <div
          ref={mapRef}
          className="relative mx-auto aspect-[1000/1200] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/70"
          style={{ boxShadow: "inset 0 0 120px rgba(0,0,0,0.6)" }}
        >
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            role="presentation"
          >
            <defs>
              <pattern id="map-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M50 0H0V50" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
              </pattern>
              <filter id="road-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width={VB_W} height={VB_H} fill="url(#map-grid)" />

            {/* terrain: contour rings, a river and a few "districts" */}
            <g fill="none" stroke="rgba(139,92,246,0.10)" strokeWidth="1.5">
              <ellipse cx="170" cy="330" rx="140" ry="90" />
              <ellipse cx="170" cy="330" rx="95" ry="58" />
              <ellipse cx="170" cy="330" rx="50" ry="28" />
              <ellipse cx="840" cy="760" rx="150" ry="100" />
              <ellipse cx="840" cy="760" rx="100" ry="64" />
              <ellipse cx="840" cy="760" rx="52" ry="30" />
              <ellipse cx="150" cy="940" rx="110" ry="70" />
              <ellipse cx="150" cy="940" rx="62" ry="38" />
            </g>
            <path
              d="M0 640 C120 600 180 700 300 650 S470 560 520 600"
              fill="none"
              stroke="rgba(56,189,248,0.14)"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <g fill="rgba(255,255,255,0.05)">
              {[[880, 150], [905, 175], [860, 185], [120, 560], [95, 585], [140, 595], [880, 1090], [850, 1110], [905, 1105]].map(
                ([cx, cy], k) => (
                  <circle key={k} cx={cx} cy={cy} r="11" />
                )
              )}
            </g>

            {/* the road: kerb, asphalt, lane markings */}
            <path d={ROAD} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="52" strokeLinecap="round" />
            <path d={ROAD} fill="none" stroke="#14141c" strokeWidth="46" strokeLinecap="round" />
            <path
              d={ROAD}
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2.5"
              strokeDasharray="14 16"
              strokeLinecap="round"
            />
            {/* the part already travelled, lit up */}
            <motion.path
              ref={pathRef}
              d={ROAD}
              fill="none"
              stroke="#a78bfa"
              strokeWidth="9"
              strokeLinecap="round"
              filter="url(#road-glow)"
              style={{ pathLength: reduce ? 1 : deskP }}
            />

            {/* start marker */}
            <circle cx="500" cy="30" r="10" fill="#0d0d10" stroke="#a78bfa" strokeWidth="3" />
          </svg>

          {/* compass rose */}
          <div className="absolute right-5 top-5 grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-ink-950/60 text-[10px] font-semibold text-zinc-500">
            <span className="absolute top-1 text-accent-soft">N</span>
            <span className="absolute bottom-1">S</span>
            <span className="absolute left-1.5">W</span>
            <span className="absolute right-1.5">E</span>
            <Icon name="compass" size={22} className="text-zinc-400" />
          </div>

          <div
            className="absolute -translate-x-1/2 text-center"
            style={{ left: pctX(500), top: pctY(30) }}
          >
            <span className="relative left-[78px] top-[-2px] whitespace-nowrap rounded-full border border-white/10 bg-ink-950/80 px-3 py-1 text-xs font-medium text-zinc-300">
              {process.startLabel}
            </span>
          </div>

          {/* stops: pin on the road + info card on the open side */}
          {STOPS.map((s, i) => {
            const active = activeCount > i;
            return (
              <div key={i}>
                <div className="absolute" style={{ left: pctX(s.x), top: pctY(s.y) }}>
                  <Pin n={i + 1} icon={s.icon} active={active} />
                </div>
                <div
                  className="absolute w-[31%] -translate-y-1/2"
                  style={{
                    top: pctY(s.y - 30),
                    ...(s.side === "left" ? { right: `${100 - (s.x / VB_W) * 100 + 5}%` } : { left: `${(s.x / VB_W) * 100 + 5}%` }),
                  }}
                >
                  <StopCard
                    i={i}
                    step={process.steps[i]}
                    milestone={process.milestones[i]}
                    active={active}
                    align={s.side === "left" ? "right" : "left"}
                  />
                </div>
              </div>
            );
          })}

          {/* destination */}
          <div
            className="absolute -translate-x-1/2 text-center"
            style={{ left: pctX(500), top: pctY(1170) }}
          >
            <div
              className={`-translate-y-[calc(100%-6px)] rounded-2xl border px-5 py-3 transition-all duration-700 ${
                done
                  ? "border-accent-soft bg-accent/20 shadow-[0_0_50px_-5px_rgba(139,92,246,0.8)]"
                  : "border-white/10 bg-ink-950/70"
              }`}
            >
              <Icon name="flag" size={22} className={`mx-auto ${done ? "text-white" : "text-zinc-500"}`} />
              <p className="mt-1 whitespace-nowrap text-sm font-semibold text-white">{process.destination.label}</p>
              <p className="whitespace-nowrap text-[11px] text-zinc-400">{process.destination.text}</p>
            </div>
          </div>

          {/* the traveller driving along the road */}
          {!reduce && (
            <div
              ref={dotRef}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: pctX(500), top: pctY(30) }}
              aria-hidden="true"
            >
              <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-accent/40" />
              <span className="relative block h-5 w-5 rounded-full border-2 border-white bg-accent shadow-[0_0_22px_6px_rgba(167,139,250,0.8)]" />
            </div>
          )}
        </div>
      </div>

      {/* ===================== MOBILE: vertical route ===================== */}
      <div className="md:hidden">
        <p className="mb-4 ml-0.5 inline-block rounded-full border border-white/10 bg-ink-950/80 px-3 py-1 text-xs font-medium text-zinc-300">
          {process.startLabel}
        </p>
        <div ref={listRef} className="relative">
          {/* road */}
          <span aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-2.5 -translate-x-1/2 rounded-full bg-ink-700" />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-px -translate-x-1/2"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.25) 50%, transparent 0)", backgroundSize: "1px 12px" }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-1 origin-top -translate-x-1/2 rounded-full bg-accent-soft shadow-[0_0_14px_rgba(167,139,250,0.9)]"
            style={{ scaleY: reduce ? 1 : mobP }}
          />
          {!reduce && (
            <span
              ref={dotMobileRef}
              aria-hidden="true"
              className="absolute left-[19px] top-0 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent shadow-[0_0_16px_4px_rgba(167,139,250,0.8)]"
            />
          )}

          <ol className="space-y-6">
            {process.steps.map((s, i) => {
              const active = activeCount > i;
              return (
                <Reveal as="li" key={s.title} className="relative pl-14">
                  <div ref={(el) => (itemRefs.current[i] = el)} className="absolute inset-0" aria-hidden="true" />
                  <span
                    className={`absolute left-0 top-3 grid h-10 w-10 place-items-center rounded-full border-2 transition-all duration-500 ${
                      active ? "border-accent-soft bg-accent text-white shadow-[0_0_22px_rgba(139,92,246,0.6)]" : "border-white/20 bg-ink-800 text-zinc-400"
                    }`}
                  >
                    <Icon name={STOPS[i].icon} size={18} />
                  </span>
                  <StopCard i={i} step={s} milestone={process.milestones[i]} active={active} />
                </Reveal>
              );
            })}
          </ol>
        </div>

        <div className="mt-6 rounded-2xl border border-accent/40 bg-accent/10 p-4 text-center">
          <Icon name="flag" size={22} className="mx-auto text-white" />
          <p className="mt-1 text-sm font-semibold text-white">{process.destination.label}</p>
          <p className="text-xs text-zinc-400">{process.destination.text}</p>
        </div>
      </div>

      {/* ===================== what we believe ===================== */}
      <div className="mx-auto mt-20 max-w-4xl">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-soft">{process.beliefs.title}</p>
          <h3 className="text-gradient mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            We believe in reliability and growth
          </h3>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {process.beliefs.items.map((b, i) => (
            <Reveal key={b.title} delay={i * 120}>
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-soft">
                  <Icon name={b.icon} size={22} />
                </span>
                <h4 className="mt-4 text-lg font-semibold text-white">{b.title}</h4>
                <p className="mt-2 leading-relaxed text-zinc-400">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
