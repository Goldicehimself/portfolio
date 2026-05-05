export default function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="section-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-2xl text-white">Isioma Golden</p>
          <p className="mt-2 text-sm text-white/50">
            (c) 2026 Isioma Golden. Software engineer building full-stack web products.
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm uppercase tracking-[0.24em] text-white/55">
          <a href="#home" className="transition hover:text-white">
            Top
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
