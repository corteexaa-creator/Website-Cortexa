import { useEffect, useState } from "react";

// Detects what the device can comfortably handle, so heavy effects
// (WebGL, cursor-reactive layers) can degrade gracefully.
function detect() {
  if (typeof window === "undefined") {
    return { reducedMotion: true, finePointer: false, webgl: false, lowPower: true };
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  const lowPower =
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    navigator.connection?.saveData === true;
  return { reducedMotion, finePointer, webgl, lowPower: !!lowPower };
}

export default function useCapabilities() {
  const [caps, setCaps] = useState(detect);
  useEffect(() => {
    const mqs = [
      window.matchMedia("(prefers-reduced-motion: reduce)"),
      window.matchMedia("(hover: hover) and (pointer: fine)"),
    ];
    const update = () => setCaps(detect());
    mqs.forEach((m) => m.addEventListener("change", update));
    return () => mqs.forEach((m) => m.removeEventListener("change", update));
  }, []);
  return caps;
}
