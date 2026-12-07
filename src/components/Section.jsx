import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";

// Shared section wrapper: heading, children, and a closing call to action.
export default function Section({ id, data, bookingUrl, ctaHref, children, alt = false }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${alt ? "bg-ink-900/60" : ""}`}>
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-soft">
            {data.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {data.title}
          </h2>
          {data.subtitle && <p className="mt-4 text-zinc-400">{data.subtitle}</p>}
        </Reveal>

        <div className="mt-14">{children}</div>

        {data.cta && (
          <Reveal className="mt-14 text-center">
            <Button href={ctaHref || bookingUrl} variant="secondary">
              {data.cta} →
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
