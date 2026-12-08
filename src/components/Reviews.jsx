import { useEffect, useState } from "react";
import { site, reviews } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";

const field =
  "w-full rounded-lg border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent";

const configured = Boolean(site.supabaseUrl && site.supabaseKey);
const endpoint = `${site.supabaseUrl}/rest/v1/reviews`;
const headers = {
  apikey: site.supabaseKey,
  "Content-Type": "application/json",
  // Legacy anon keys are JWTs and go in Authorization too; new sb_publishable_ keys must not.
  ...(site.supabaseKey.startsWith("eyJ") ? { Authorization: `Bearer ${site.supabaseKey}` } : {}),
};

function Stars({ value, size = 18 }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true"
          className={n <= value ? "text-amber-400" : "text-zinc-700"} fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

function StarInput({ value, onChange }) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          className="rounded p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft"
        >
          <svg width="28" height="28" viewBox="0 0 20 20" fill="currentColor"
            className={n <= value ? "text-amber-400" : "text-zinc-700 hover:text-amber-400/60"}>
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(configured);
  const [loadError, setLoadError] = useState(false);
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function load() {
    if (!configured) return;
    try {
      const res = await fetch(
        `${endpoint}?select=id,name,rating,comment,created_at&order=created_at.desc&limit=50`,
        { headers }
      );
      if (!res.ok) throw new Error("load failed");
      setList(await res.json());
      setLoadError(false);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    if (!rating) {
      setStatus("norating");
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // bot
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify({
          name: String(data.get("name")).trim(),
          rating,
          comment: String(data.get("comment")).trim(),
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
      form.reset();
      setRating(0);
      load();
    } catch {
      setStatus("error");
    }
  }

  const average = list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0;

  return (
    <Section id="reviews" data={reviews}>
      {!configured && (
        <p className="mx-auto mb-8 max-w-2xl rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-center text-sm text-amber-300">
          Reviews are not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.
        </p>
      )}

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          {list.length > 0 && (
            <div className="mb-5 flex items-center gap-3">
              <Stars value={Math.round(average)} />
              <span className="text-sm text-zinc-400">
                {average.toFixed(1)} average · {list.length} review{list.length > 1 ? "s" : ""}
              </span>
            </div>
          )}

          <div className="max-h-[32rem] space-y-3 overflow-y-auto pr-1">
            {loading && <p className="text-sm text-zinc-500">Loading reviews…</p>}
            {loadError && (
              <p className="text-sm text-rose-400">Couldn't load reviews right now. Please try again later.</p>
            )}
            {!loading && !loadError && configured && list.length === 0 && (
              <p className="card p-6 text-sm text-zinc-400">No reviews yet. Be the first to write one!</p>
            )}
            {list.map((r) => (
              <article key={r.id} className="card p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium text-white">{r.name}</h3>
                  <time className="text-xs text-zinc-500" dateTime={r.created_at}>
                    {new Date(r.created_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                  </time>
                </div>
                <div className="mt-1"><Stars value={r.rating} size={16} /></div>
                {/* React escapes this text, so user input can't inject HTML */}
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-zinc-400">{r.comment}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-2">
          <form onSubmit={onSubmit} className="card space-y-4 p-6">
            <h3 className="font-semibold text-white">Write a review</h3>

            <label className="block text-sm">
              <span className="mb-1.5 block text-zinc-300">Your name</span>
              <input name="name" required maxLength={60} autoComplete="name" className={field} placeholder="Jane Doe" />
            </label>

            <div className="text-sm">
              <span className="mb-1.5 block text-zinc-300">Rating</span>
              <StarInput value={rating} onChange={(n) => { setRating(n); if (status === "norating") setStatus("idle"); }} />
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block text-zinc-300">Your review</span>
              <textarea name="comment" rows={4} required minLength={10} maxLength={1000} className={field}
                placeholder="How was your experience?" />
            </label>

            {/* honeypot against bots */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

            <Button type="submit" disabled={!configured || status === "sending"} className="w-full disabled:opacity-60">
              {status === "sending" ? "Posting…" : "Post review"}
            </Button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm">
              {status === "success" && <span className="text-emerald-400">Thanks! Your review is now live.</span>}
              {status === "norating" && <span className="text-rose-400">Please choose a star rating.</span>}
              {status === "error" && <span className="text-rose-400">Something went wrong. Please try again.</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
