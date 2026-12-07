import { useState } from "react";
import { faq } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Icon from "./Icons.jsx";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <Section id="faq" data={faq} ctaHref="#contact" alt>
      <div className="mx-auto max-w-3xl space-y-3">
        {faq.items.map((item, i) => {
          const open = openIdx === i;
          return (
            <Reveal key={item.q} delay={i * 50}>
              <div className="card overflow-hidden">
                <h3>
                  <button
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-white"
                    aria-expanded={open}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpenIdx(open ? -1 : i)}
                  >
                    {item.q}
                    <Icon
                      name="plus"
                      size={20}
                      className={`shrink-0 text-accent-soft transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400">{item.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
