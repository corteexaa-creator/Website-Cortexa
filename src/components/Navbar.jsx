import { useEffect, useState } from "react";
import { site, nav } from "../data/content.js";
import Button from "./Button.jsx";
import ContactPopover from "./ContactPopover.jsx";
import Icon from "./Icons.jsx";

export default function Navbar({ tour = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open
          ? "border-b border-white/[0.08] bg-ink-950/60 backdrop-blur-[12px]"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href={tour ? "#" : "#top"} className="flex items-center gap-2 font-semibold text-white">
          {/* REPLACE: swap this mark for your logo */}
          <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-sm font-bold">
            {site.name.replace("[", "").charAt(0)}
          </span>
          <span>{site.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {tour && (
            <a href="#work" className="text-sm text-zinc-400 transition hover:text-white">
              ← All projects
            </a>
          )}
          {!tour && nav.map((l) => (
            <a key={l.href} href={l.href} className="group relative text-sm text-zinc-400 transition hover:text-white">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent-soft transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ContactPopover />
          <button
            className="rounded-md p-2 text-zinc-300 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <div className="container-x pb-6 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {tour && (
              <a
                href="#work"
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                ← All projects
              </a>
            )}
            {!tour && nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <Button href={site.bookingUrl} className="mt-3">
              Book a Free Call
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
