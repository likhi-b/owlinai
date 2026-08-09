import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "../data/site";

/**
 * The services read as a printed index: numeral, title, dotted leader, and a
 * row that opens in place. Exactly one entry is ever open, so the section has
 * a fixed, dense footprint instead of six stacked cards.
 */
export function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10">
        <div className="border-b border-ink pb-3">
          <span className="label">What we do</span>
        </div>

        <div>
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <div
                key={s.title}
                onMouseEnter={() => setOpen(i)}
                className="border-b border-rule"
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-baseline gap-4 py-4 text-left sm:gap-6"
                >
                  <span
                    className={`w-8 shrink-0 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                      isOpen ? "text-ochre" : "text-ink-3"
                    }`}
                  >
                    {s.numeral}
                  </span>

                  <span
                    className={`font-display text-[1.35rem] leading-tight transition-[font-variation-settings,color] duration-300 sm:text-[1.7rem] ${
                      isOpen ? "text-ink" : "text-ink-2"
                    }`}
                  >
                    {s.title}
                  </span>

                  <span aria-hidden className="leader hidden sm:block" />

                  <span
                    aria-hidden
                    className={`shrink-0 font-mono text-[13px] transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-ochre" : "text-ink-3"
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[58ch] pb-6 text-[15px] leading-relaxed text-ink-2 sm:pl-14">
                        {s.blurb}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
