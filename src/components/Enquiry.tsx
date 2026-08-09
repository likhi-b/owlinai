import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { site, topics } from "../data/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "ok" | "error";

/**
 * Set VITE_FORM_ENDPOINT (see .env.example) to a Formspree / Web3Forms /
 * Getform URL or your own API and enquiries are POSTed there. Unset, the form
 * falls back to composing a mailto: so it is never a dead end.
 */
const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

/**
 * The enquiry is written as a sentence the visitor completes, rather than a
 * stack of labelled boxes. Same fields, same validation — it just reads like
 * a note instead of a database form.
 */
export function Enquiry() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "We'll need a name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "That email doesn't look right.";
    if (message.length < 12) next.message = "A sentence or two about the project helps.";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!endpoint) {
      // No form service configured — hand it to the visitor's mail client.
      const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `owlin ai enquiry — ${topic}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("ok");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          _subject: `owlin ai enquiry — ${topic}`,
        }),
      });
      if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const messages = Object.values(errors);
  const note =
    messages.length > 0
      ? messages.join("  ·  ")
      : status === "sending"
        ? "Sending…"
        : status === "ok"
          ? endpoint
            ? "Thank you — we'll reply within a working day."
            : "Your mail client should now be open, filled in."
          : status === "error"
            ? `That didn't send. Please email ${site.email} instead.`
            : "";

  return (
    <section id="enquiry" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1220px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="flex items-baseline justify-between gap-6 border-b border-paper/25 pb-3">
          <span className="label">Get in touch</span>
          <span className="label text-paper/40">Answered within a working day</span>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <p className="max-w-[46ch] font-display text-[clamp(1.4rem,3.4vw,2.2rem)] leading-[1.9] text-paper">
            My name is
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="your name"
              aria-label="Your name"
              className="blank"
            />
            , you can reach me at
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              aria-label="Your email"
              className="blank"
            />
            , and I need help with
            <select name="topic" aria-label="What you need" className="blank" defaultValue={topics[0]}>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            .
          </p>

          <div className="mt-14">
            <span className="label text-paper/40">Here is what I'm building</span>
            <textarea
              name="message"
              rows={3}
              placeholder="What are you building, and what's in the way?"
              aria-label="Project details"
              className="ruled-sheet mt-4"
            />
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-paper/20 pt-6">
            <button
              type="submit"
              disabled={status === "sending"}
              className="border border-paper bg-paper px-8 py-3.5 font-mono text-[12px] tracking-[0.16em] text-ink uppercase transition-colors hover:bg-transparent hover:text-paper disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:bg-paper disabled:hover:text-ink"
            >
              {status === "sending" ? "Sending…" : "Send it"}
            </button>

            <p className="font-mono text-[11.5px] tracking-[0.1em] text-paper/45" role="status">
              {note}
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
