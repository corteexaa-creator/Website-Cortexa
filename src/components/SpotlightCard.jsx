// Glass card with a cursor-following spotlight and an animated shimmer border.
// The visuals live in index.css (.spot-card); this only feeds it pointer coords.
export default function SpotlightCard({ as: Tag = "article", className = "", children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onPointerMove={onMove} className={`spot-card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
