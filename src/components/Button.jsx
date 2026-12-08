import MagneticButton from "./MagneticButton.jsx";

const styles = {
  primary:
    "btn-shimmer bg-accent text-white hover:bg-accent-soft shadow-[0_0_34px_-8px] shadow-accent/70",
  secondary:
    "border border-white/10 bg-white/[0.03] text-white backdrop-blur-md hover:bg-white/[0.07] hover:border-white/25",
  ghost: "text-zinc-300 hover:text-white",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}) {
  const sizing = size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3 text-sm sm:text-base";
  const external = href && /^https?:/.test(href);
  return (
    <MagneticButton
      as={href ? "a" : "button"}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft ${sizing} ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </MagneticButton>
  );
}
