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
      className="relative overflow-hidden bg-hero-grid pb-16 pt-10 sm:pb-24 lg:pb-28 lg:pt-16"
    >
      <div className="absolute left-1/2 top-28 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/12 blur-[120px]" />
      <div className="absolute right-10 top-1/3 h-40 w-40 rounded-full bg-teal/10 blur-[100px]" />

      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.38em] text-gold">
            Software Engineer / Full-Stack Developer
          </p>
          <h1 className="font-display text-5xl leading-[0.96] text-white sm:text-6xl lg:text-8xl">
            I build scalable web applications and SaaS platforms.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
            Isioma Golden is a Lagos-based full-stack developer experienced in
            responsive frontends, secure REST APIs, database-backed systems, and
            deployed SaaS workflows.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="secondary">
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

        <div className="relative">
          <div className="relative mx-auto max-w-[640px]">
            <div className="glass-panel absolute -left-6 top-8 hidden w-40 rounded-[28px] p-4 sm:block">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Current Focus</p>
              <p className="mt-3 font-display text-2xl text-white">Full-Stack Apps</p>
            </div>
            <div className="mb-5 overflow-hidden rounded-[36px] border border-white/10 bg-[#10141b] shadow-card">
              <img
                src="/p/newpic-removebg-preview.png"
                alt="Isioma Golden"
                className="h-[360px] w-full object-contain object-center sm:h-[420px]"
              />
            </div>
            <div className="overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#141821] to-[#0a0d12] p-6 shadow-glow">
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
                <pre className="overflow-x-auto text-sm leading-7 text-white/78">
                  <code>{`const developer = {
  name: "Isioma Golden",
  role: "Software Engineer",
  focus: ["Frontend", "Backend", "SaaS Architecture"],
  shipping: "Responsive UIs. Secure APIs. Deployed products."
};`}</code>
                </pre>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-gold">Core Stack</p>
                  <div className="mt-4 flex flex-wrap gap-2">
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
            <div className="glass-panel absolute -bottom-8 right-4 max-w-[240px] rounded-[28px] p-5 sm:right-0">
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
