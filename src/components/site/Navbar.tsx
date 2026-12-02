import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "./content";
import { Logo } from "./Logo";

export function Navbar({ onBook }: { onBook: () => void }) {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/90 shadow-[var(--shadow-soft)] backdrop-blur-md" : "bg-background/60 backdrop-blur-sm"}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="shrink-0" aria-label="Creative Editing Agency — home" onClick={() => setOpen(false)}>
          <Logo className="w-28 rounded-lg sm:w-36" />
        </a>
        <ul className="hidden items-center gap-6 xl:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                className={`link-underline pb-1 text-sm transition-colors ${active === n.id ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={onBook} className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:bg-tan sm:inline-flex">
            Book a Project
          </button>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-tan/60 xl:hidden"
            onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <div id="mobile-menu"
        className={`grid overflow-hidden border-t border-tan/30 bg-background transition-[grid-template-rows,opacity] duration-300 xl:hidden ${open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0">
          <ul className="flex h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto px-6 py-6">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                  className={`block py-3 font-display text-2xl ${active === n.id ? "text-foreground" : "text-muted-foreground"}`}>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <button tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); onBook(); }}
                className="w-full rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground">
                Book a Project
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
