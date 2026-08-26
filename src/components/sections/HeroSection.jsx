import Button from "../ui/Button";

const techBadges = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Tailwind",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-grid pb-20 pt-8 sm:pb-24 sm:pt-12 lg:min-h-[calc(100vh-84px)] lg:pb-28 lg:pt-16"
    >
      <div className="animate-pulse-soft absolute left-1/2 top-28 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/12 blur-[120px]" />
      <div className="animate-pulse-soft absolute right-10 top-1/3 h-40 w-40 rounded-full bg-teal/10 blur-[100px] [animation-delay:1.5s]" />

      <div className="section-shell grid min-w-0 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <div data-reveal className="min-w-0 max-w-2xl">
          <p className="mb-5 max-w-full text-[10px] font-semibold uppercase leading-5 tracking-[0.26em] text-gold min-[380px]:text-xs min-[380px]:tracking-[0.32em] sm:tracking-[0.38em]">
            Software Engineer / Full-Stack Developer
          </p>
          <h1 className="text-balance font-display text-[2.35rem] leading-[1.02] text-white min-[380px]:text-[2.7rem] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            I build scalable web applications and <span className="text-gradient">SaaS platforms.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:mt-7 sm:text-xl sm:leading-8">
            Isioma Golden is a Lagos-based full-stack developer experienced in
            responsive frontends, secure REST APIs, database-backed systems, and
            deployed SaaS workflows.
          </p>
          <div className="mt-10 flex min-w-0 flex-col gap-4 sm:flex-row">
            <Button href="#projects" className="w-full sm:w-auto">View Projects</Button>
            <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
              Contact Me
            </Button>
          </div>
          <div className="mt-12 grid max-w-xl gap-6 border-t border-white/10 pt-8 text-sm text-white/58 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-semibold text-white">Vercel</p>
              <p className="mt-2 uppercase tracking-[0.18em]">Frontend deploys</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">Render</p>
              <p className="mt-2 uppercase tracking-[0.18em]">Backend deploys</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">RBAC</p>
              <p className="mt-2 uppercase tracking-[0.18em]">SaaS workflows</p>
            </div>
          </div>
        </div>

        <div data-reveal="scale" style={{ "--reveal-delay": "160ms" }} className="relative min-w-0 max-w-full">
          <div className="relative mx-auto min-w-0 max-w-[640px]">
            <div className="glass-panel animate-float-soft absolute -left-6 top-8 z-10 hidden w-40 rounded-[28px] p-4 sm:block">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Current Focus</p>
              <p className="mt-3 font-display text-2xl text-white">Full-Stack Apps</p>
            </div>
            <div className="mb-5 overflow-hidden rounded-[36px] border border-white/10 bg-[#10141b] shadow-card">
              <img
                src="/p/newpic-removebg-preview.png"
                alt="Isioma Golden"
                className="h-[300px] w-full object-contain object-center transition duration-700 hover:scale-[1.025] sm:h-[420px]"
              />
            </div>
            <div className="min-w-0 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#141821] to-[#0a0d12] p-4 shadow-glow sm:rounded-[36px] sm:p-6">
              <div className="rounded-[28px] border border-white/10 bg-black/35 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose/80" />
                    <span className="h-3 w-3 rounded-full bg-gold/80" />
                    <span className="h-3 w-3 rounded-full bg-teal/80" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.28em] text-white/40">
                    app/overview.tsx
                  </span>
                </div>
                <pre className="max-w-full whitespace-pre-wrap break-words text-xs leading-6 text-white/78 sm:text-sm sm:leading-7">
                  <code>{`const developer = {
  name: "Isioma Golden",
  role: "Software Engineer",
  focus: ["Frontend", "Backend", "SaaS Architecture"],
  shipping: "Responsive UIs. Secure APIs. Deployed products."
};`}</code>
                </pre>
              </div>

              <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-gold">Core Stack</p>
                  <div className="mt-4 flex min-w-0 flex-wrap gap-2">
                    {techBadges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-white/10 bg-black/25 px-3 py-2 text-xs uppercase tracking-[0.16em] text-white/68"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.26em] text-gold">Delivery Style</p>
              <p className="mt-4 text-sm leading-7 text-white/68">
                    I focus on clear UI, structured backend logic, secure APIs, and
                    deployment-ready full-stack systems.
              </p>
                </div>
              </div>
            </div>
            <div className="glass-panel animate-float-soft relative z-10 -mt-5 ml-auto max-w-[260px] rounded-[24px] p-5 sm:absolute sm:-bottom-8 sm:right-0 sm:mt-0 sm:rounded-[28px] [animation-delay:1.2s]">
              <p className="text-xs uppercase tracking-[0.3em] text-mist/65">Latest Build</p>
              <p className="mt-3 font-display text-3xl text-white">DataWatch NG</p>
              <p className="mt-3 text-sm leading-7 text-white/60">
                Full-stack telecom monitoring app with usage analytics, fraud alerts, and WhatsApp support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
