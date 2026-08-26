import { useEffect, useState } from "react";
import Button from "../ui/Button";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-obsidian/85 shadow-[0_10px_40px_rgba(0,0,0,.25)] backdrop-blur-2xl" : "border-b border-transparent bg-obsidian/40 backdrop-blur-md"}`}>
      <div className="section-shell">
        <nav className={`flex w-full min-w-0 items-center justify-between gap-3 overflow-hidden transition-all duration-300 ${scrolled ? "py-3" : "py-4"}`}>
          <a href="#home" className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
            <span className="flex h-11 w-11 overflow-hidden rounded-full border border-gold/30 bg-white/5">
              <img
                src="/p/newpic-removebg-preview.png"
                alt="Isioma Golden"
                className="h-full w-full object-contain object-center"
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg tracking-[0.05em] text-white min-[380px]:text-xl min-[380px]:tracking-[0.08em]">
                Isioma Golden
              </span>
              <span className="block truncate text-[10px] uppercase tracking-[0.22em] text-white/45 min-[380px]:text-xs min-[380px]:tracking-[0.28em]">
                Software Engineer
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative py-2 text-xs uppercase tracking-[0.22em] text-white/65 transition after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:text-white hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
            <Button href="#contact" variant="secondary">
              Let's Talk
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="relative h-5 w-5">
              <span className={`absolute left-0 top-1 block h-0.5 w-5 bg-current transition ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 top-2.5 block h-0.5 w-5 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-4 block h-0.5 w-5 bg-current transition ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>

        <div id="mobile-navigation" className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${menuOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <div className="glass-panel mb-4 rounded-3xl p-4 shadow-card">
              <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm uppercase tracking-[0.22em] text-white/72 transition hover:bg-white/5 hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button href="#contact" variant="secondary" className="mt-3 w-full">
                Let's Talk
              </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
