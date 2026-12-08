import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import useCapabilities from "../hooks/useCapabilities.js";

// Book-page card: flips open from its spine when scrolled into view, hovers
// in the air over a soft shadow, and tilts in 3D toward the cursor.
export default function FloatingCard({ children, index = 0, className = "" }) {
  const ref = useRef(null);
  const { finePointer, reducedMotion } = useCapabilities();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 14, mass: 0.6 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 14, mass: 0.6 });
  const tilt = finePointer && !reducedMotion;
  const float = !reducedMotion;
  const page = String(index + 1).padStart(2, "0");

  const onMove = (e) => {
    if (!tilt) return;
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    tiltY.set(nx * 18);
    tiltX.set(-ny * 18);
  };
  const reset = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const dur = 5.5 + index * 0.9;
  const phase = index * 0.8;

  return (
    <div className={`h-full pb-8 ${className}`} style={{ perspective: 1400 }}>
      {/* 1. page turn on entry, hinged at the left "spine" */}
      <motion.div
        className="relative h-full"
        style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
        initial={reducedMotion ? false : { rotateY: -80, opacity: 0, y: 50 }}
        whileInView={{ rotateY: 0, opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.15, delay: index * 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* floor shadow that breathes with the float */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -bottom-1 h-6 rounded-[50%] bg-accent/30 blur-xl"
          animate={float ? { scaleX: [1, 0.82, 1], opacity: [0.55, 0.25, 0.55] } : undefined}
          transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: phase }}
        />

        {/* 2. hovering in the air */}
        <motion.div
          className="h-full"
          animate={float ? { y: [0, -14, 0], rotateZ: [0, index % 2 ? -0.6 : 0.6, 0] } : undefined}
          transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: phase }}
        >
          {/* 3. cursor tilt */}
          <motion.div
            ref={ref}
            className="group/page relative h-full"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onPointerMove={onMove}
            onPointerLeave={reset}
          >
            {children}

            {/* book details: spine, page number, folded corner */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-3 left-0 w-[3px] rounded-full bg-gradient-to-b from-accent-soft/70 via-accent/30 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 font-mono text-[10px] tracking-[0.2em] text-zinc-500"
            >
              P.{page}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-9 w-9 rounded-br-2xl transition-all duration-300 group-hover/page:h-12 group-hover/page:w-12"
              style={{
                background:
                  "linear-gradient(135deg, transparent 50%, rgba(139,92,246,0.35) 50%, rgba(255,255,255,0.1) 100%)",
                boxShadow: "-4px -4px 10px rgba(0,0,0,0.35)",
                clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
