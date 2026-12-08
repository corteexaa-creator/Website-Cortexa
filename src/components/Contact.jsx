import { site, contact } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import Icon from "./Icons.jsx";

function Option({ href, icon, title, detail, external = true, primary = false }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group spot-card flex items-center gap-4 p-5 text-left sm:p-6 ${
        primary ? "!border-accent/50 !bg-accent/10" : ""
      }`}
    >
      <span
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
          primary ? "bg-accent text-white" : "bg-white/5 text-accent-soft"
        }`}
      >
        <Icon name={icon} size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold text-white">{title}</span>
        <span className="mt-0.5 block truncate text-sm text-zinc-400">{detail}</span>
      </span>
      <span
        aria-hidden="true"
        className="text-xl text-zinc-500 transition-all group-hover:translate-x-1 group-hover:text-white"
      >
        →
      </span>
    </a>
  );
}

export default function Contact() {
  const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-4xl text-center" data-section-heading>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-soft">{contact.eyebrow}</p>
          <h2 className="mt-4 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-7xl">
            {contact.headline}
            <span className="text-accent-soft">?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">{contact.subtitle}</p>
        </Reveal>

        <Reveal delay={150} className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
          <Option primary href={site.bookingUrl} icon="calendar" title="Book a free call" detail="Pick a time that suits you" />
          <Option href={whatsappHref} icon="whatsapp" title="WhatsApp us" detail="Quick replies, any question" />
          <Option href={`mailto:${site.email}`} icon="mail" title="Email us" detail={site.email} external={false} />
          <Option href="#message" icon="chat" title="Send us a message" detail="Fill in a short form below" external={false} />
        </Reveal>

        <Reveal delay={250}>
          <p className="mt-8 text-center text-sm text-zinc-500">{contact.reply}</p>
        </Reveal>
      </div>
    </section>
  );
}
