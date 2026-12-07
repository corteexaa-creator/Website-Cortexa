import { useState } from "react";
import { site, contact } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";
import Icon from "./Icons.jsx";

const field =
  "w-full rounded-lg border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    // Web3Forms needs an access key; Formspree ignores it.
    if (site.web3formsKey) data.append("access_key", site.web3formsKey);

    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

  return (
    <Section id="contact" data={contact} bookingUrl={site.bookingUrl}>
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-zinc-300">Your name</span>
                <input name="name" required autoComplete="name" className={field} placeholder="Jane Doe" />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-zinc-300">Email</span>
                <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@business.com" />
              </label>
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block text-zinc-300">Phone number</span>
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                pattern="[+]?[0-9\s\-()]{7,18}"
                title="Enter a valid phone number, e.g. +91 98765 43210"
                className={field}
                placeholder="+91 98765 43210"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-zinc-300">What do you need?</span>
                <select name="need" required defaultValue="" className={field}>
                  <option value="" disabled>Select one</option>
                  {contact.needs.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-zinc-300">Budget range</span>
                <select name="budget" required defaultValue="" className={field}>
                  <option value="" disabled>Select one</option>
                  {contact.budgets.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block text-zinc-300">Tell us about your business</span>
              <textarea name="message" rows={5} required className={field} placeholder="What takes most of your time today?" />
            </label>

            {/* honeypot against bots */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

            <Button type="submit" disabled={status === "sending"} className="w-full disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send message"}
            </Button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm">
              {status === "success" && (
                <span className="text-emerald-400">Thanks! We got your message and will reply soon.</span>
              )}
              {status === "error" && (
                <span className="text-rose-400">
                  Something went wrong. Please email us at {site.email} instead.
                </span>
              )}
            </p>
          </form>
        </Reveal>

        <Reveal delay={120} className="space-y-3 lg:col-span-2">
          <Button href={site.bookingUrl} className="w-full">
            <Icon name="calendar" size={18} /> Book a free call
          </Button>
          <Button href={whatsappHref} variant="secondary" className="w-full">
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </Button>
          <Button href={`mailto:${site.email}`} variant="secondary" className="w-full">
            <Icon name="mail" size={18} /> {site.email}
          </Button>
          <p className="pt-2 text-sm text-zinc-500">
            We usually reply within one business day. [Edit to match your real response time.]
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
