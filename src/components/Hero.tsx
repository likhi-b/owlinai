import { motion } from "framer-motion";
import { site } from "../data/site";

const word = {
  hidden: { opacity: 0, y: "0.4em" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const fade = {
  hidden: { opacity: 0 },
  show: (i: number) => ({
    opacity: 1,
    transition: { duration: 0.9, delay: 0.55 + i * 0.1 },
  }),
};

export function Hero() {
  return (
    <section id="top" className="pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10">
        {/* masthead rule with running head */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex items-baseline justify-between gap-6 border-b border-ink pb-3"
        >
          <span className="label">{site.name}</span>
          <span className="label text-ink-3">AI systems, built to ship</span>
        </motion.div>

        {/* the motto, one word per line, set as large as the column allows */}
        <h1 className="mt-10 sm:mt-14">
          <span className="sr-only">{site.motto}</span>
          {["Insight.", "Intelligence.", "Impact."].map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={word}
                initial="hidden"
                animate="show"
                aria-hidden
                className={`block text-[clamp(2.9rem,11vw,8.5rem)] leading-[0.92] tracking-[-0.03em] ${
                  i === 2 ? "font-normal text-ochre italic" : ""
                }`}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* the description sits low and right — deliberately off the axis of the motto */}
        <div className="mt-12 grid gap-8 border-t border-rule pt-6 sm:mt-16 lg:grid-cols-12">
          <motion.p
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="text-[15px] leading-relaxed text-ink-2 lg:col-span-4 lg:col-start-6"
          >
            We build production-grade LLM, Speech AI and GenAI systems — fine-tuned for the job,
            served fast enough to be useful, and shipped to real users.
          </motion.p>

          <motion.div
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="lg:col-span-3 lg:col-start-10 lg:justify-self-end"
          >
            <a
              href="#enquiry"
              className="group inline-flex items-center gap-3 font-mono text-[12px] tracking-[0.16em] uppercase"
            >
              <span className="index-link" data-active="true">
                Make an enquiry
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
