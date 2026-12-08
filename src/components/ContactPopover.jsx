import { useEffect, useRef, useState } from "react";
import { site } from "../data/content.js";
import Icon from "./Icons.jsx";

// "Contact us" pill in the navbar that opens a small dropdown of quick actions.
export default function ContactPopover({ className = "" }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  const close = () => setOpen(false);
  const item =
    "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-zinc-200 transition hover:bg-white/10 hover:text-white";

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-[0_0_30px_-8px] shadow-accent/60 transition hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft"
      >
        <Icon name="mail" size={16} />
        <span>Contact us</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Contact options"
          className="absolute right-0 top-full z-50 mt-2 w-56 rounded-3xl border border-white/10 bg-ink-900 p-2 shadow-xl shadow-black/40"
        >
          <a role="menuitem" href={site.bookingUrl} target="_blank" rel="noopener noreferrer" onClick={close} className={item}>
            <Icon name="calendar" size={18} /> Book a free call
          </a>
          <a role="menuitem" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={close} className={item}>
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
          <a role="menuitem" href={`mailto:${site.email}`} onClick={close} className={item}>
            <Icon name="mail" size={18} /> Email us
          </a>
          <a role="menuitem" href="#contact" onClick={close} className={item}>
            <Icon name="plus" size={18} /> Send a message
          </a>
        </div>
      )}
    </div>
  );
}
