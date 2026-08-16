import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { asset, navLinks, site } from "../data/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [...navLinks, { id: "enquiry", label: "Enquiry" }];

  /**
   * Scroll is driven here rather than left to the anchor so that closing the
   * menu and moving the page stay in step, and so repeat taps on the current
   * section still scroll. The menu deliberately does NOT lock body scroll: a
   * committed `overflow: hidden` on the body makes the viewport unscrollable,
   * and clearing it in the same tap is too late to take effect, which silently
   * swallowed the jump on mobile.
   */
  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return; // let the browser try if the section is somehow missing

    e.preventDefault();
    setOpen(false);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-rule bg-paper/94 backdrop-blur-[2px]" : ""
      }`}
    >
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10">
        <nav className="flex h-16 items-center justify-between">
          <a
            href="#top"
            onClick={(e) => goTo(e, "top")}
            className="flex items-baseline gap-3"
            aria-label={`${site.name} — home`}
          >
            <img src={asset("owl-mark.png")} alt="" className="h-8 w-auto translate-y-1.5" />
            <span className="font-display text-[1.45rem] font-semibold tracking-tight">
              {site.name}
            </span>
          </a>

          <div className="hidden items-center gap-9 sm:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="index-link font-mono text-[12px] tracking-[0.14em] text-ink-2 uppercase hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center border border-rule sm:hidden"
          >
            {open ? (
              <X className="size-4.5" strokeWidth={1.4} />
            ) : (
              <Menu className="size-4.5" strokeWidth={1.4} />
            )}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-rule bg-paper sm:hidden"
          >
            <div className="mx-auto max-w-[1220px] px-6 pb-8">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => goTo(e, l.id)}
                  className="block border-b border-rule-2 py-4 font-display text-xl"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
