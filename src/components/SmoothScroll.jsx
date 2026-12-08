import { useEffect } from "react";
import Lenis from "lenis";
import useCapabilities from "../hooks/useCapabilities.js";

const NAV_OFFSET = 88; // fixed navbar (64px) + breathing room

// Inertial scrolling (Lenis) + in-page links that land on the section HEADING,
// not the padded top edge of the section. Skipped for reduced-motion users
// (native anchor jumps are used instead, see scroll-margin in index.css).
export default function SmoothScroll() {
  const { reducedMotion } = useCapabilities();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const goTo = (target, attempt = 0) => {
      lenis.scrollTo(target, {
        offset: -NAV_OFFSET,
        duration: 1.3,
        // layout can shift while scrolling (images, async reviews); re-aim once
        onComplete: () => {
          const off = target.getBoundingClientRect().top - NAV_OFFSET;
          if (Math.abs(off) > 4 && attempt < 2) goTo(target, attempt + 1);
        },
      });
    };

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const hash = a.getAttribute("href");
      if (hash === "#" || hash.startsWith("#/")) return; // app routes, handled by useHashRoute
      if (hash === "#top") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.3 });
        history.replaceState(null, "", hash);
        return;
      }
      const section = document.querySelector(hash);
      if (!section) return;
      e.preventDefault();
      const target = section.querySelector("[data-section-heading]") || section;
      goTo(target);
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return null;
}
