import { useEffect, useRef } from "react";
import useCapabilities from "../hooks/useCapabilities.js";

// Soft radial light that trails the cursor across the whole page.
export default function CursorSpotlight() {
  const ref = useRef(null);
  const { finePointer, reducedMotion } = useCapabilities();

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const el = ref.current;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 3;
    let x = tx, y = ty, raf;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[600px] w-[600px] rounded-full will-change-transform"
      style={{
        background:
          "radial-gradient(circle, rgba(139,92,246,0.13) 0%, rgba(139,92,246,0.05) 35%, transparent 65%)",
      }}
    />
  );
}
