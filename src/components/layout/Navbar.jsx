import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-obsidian/60 backdrop-blur-xl">
      <div className="section-shell">
        <nav className="flex items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 overflow-hidden rounded-full border border-gold/30 bg-white/5">
              <img
                src="/p/newpic-removebg-preview.png"
                alt="Isioma Golden"
                className="h-full w-full object-contain object-center"
              />
            </span>
            <span>
              <span className="block font-display text-xl tracking-[0.08em] text-white">
                Isioma Golden
              </span>
              <span className="text-xs uppercase tracking-[0.32em] text-white/45">
                Software Engineer
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm uppercase tracking-[0.24em] text-white/72 transition hover:text-white"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          </button>
        </nav>

        {menuOpen && (
          <div className="glass-panel mb-4 rounded-3xl p-5 lg:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm uppercase tracking-[0.24em] text-white/72 transition hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button href="#contact" variant="secondary" className="w-full">
                Let's Talk
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
