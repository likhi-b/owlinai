import { site } from "../data/site";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-6 border-t border-paper/15 px-6 py-6 sm:px-10">
        <span className="font-mono text-[11px] tracking-[0.16em] text-paper/45 uppercase">
          {site.motto}
        </span>
        <span className="font-mono text-[11px] tracking-[0.16em] text-paper/45 uppercase">
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
    </footer>
  );
}
