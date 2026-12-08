import { useEffect, useRef } from "react";
import useCapabilities from "../hooks/useCapabilities.js";

// Spatial dot-grid background. Dots near the pointer light up and are
// pushed away, so the surface feels like a reactive canvas.
const GAP = 30;
const RADIUS = 170;

export default function DotGrid() {
  const canvasRef = useRef(null);
  const { reducedMotion, finePointer, lowPower } = useCapabilities();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const animated = finePointer && !reducedMotion && !lowPower;
    const pointer = { x: -9999, y: -9999 };
    let w = 0, h = 0, raf = 0, running = true;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!animated) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let gx = GAP / 2; gx < w; gx += GAP) {
        for (let gy = GAP / 2; gy < h; gy += GAP) {
          const dx = gx - pointer.x;
          const dy = gy - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          let x = gx, y = gy, r = 1, a = 0.1;
          if (d < RADIUS) {
            const t = 1 - d / RADIUS;
            const push = t * t * 14;
            x += (dx / (d || 1)) * push;
            y += (dy / (d || 1)) * push;
            r = 1 + t * 1.6;
            a = 0.1 + t * 0.75;
            ctx.fillStyle = `rgba(167,139,250,${a})`;
          } else {
            ctx.fillStyle = "rgba(255,255,255,0.1)";
          }
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = () => {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onVis = () => {
      running = !document.hidden;
      if (running && animated) raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (animated) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVis);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reducedMotion, finePointer, lowPower]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        maskImage: "radial-gradient(ellipse 90% 80% at 50% 30%, black 30%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 30%, black 30%, transparent 100%)",
      }}
    />
  );
}
