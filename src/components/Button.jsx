const styles = {
  primary:
    "bg-accent text-white hover:bg-accent-soft shadow-[0_0_30px_-8px] shadow-accent/60",
  secondary: "border border-white/15 text-white hover:bg-white/5 hover:border-white/30",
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
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft ${sizing} ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
