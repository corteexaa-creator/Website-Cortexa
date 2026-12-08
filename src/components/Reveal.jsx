import { motion, useReducedMotion } from "framer-motion";

// Scroll-triggered reveal (fade + rise + de-blur). `delay` is in ms, so
// existing call sites and their staggering keep working unchanged.
export default function Reveal({ children, delay = 0, className = "", as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  if (reduce) return <Comp className={className} {...rest}>{children}</Comp>;
  return (
    <Comp
      className={className}
      {...rest}
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}
