import SectionHeading from "../ui/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div data-reveal="scale" className="relative">
            <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-gold/20 via-transparent to-teal/20 blur-3xl" />
            <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-[#151a23] to-[#0c0f15] p-5 shadow-card sm:min-h-[520px] sm:rounded-[36px] sm:p-8">
              <div className="mb-6 overflow-hidden rounded-[28px] border border-white/10 bg-[#10141b]">
                <img
                  src="/p/newpic-removebg-preview.png"
                  alt="Isioma Golden"
                  className="h-72 w-full object-contain object-center"
                />
              </div>
              <div className="rounded-[28px] border border-white/10 bg-black/25 p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">What I Do</p>
                <div className="mt-6 space-y-4">
                  {[
                    "Frontend development",
                    "Backend development",
                    "API integration",
                    "Database design",
                    "Deployment",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-[18px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/72"
                    >
                      <span>{item}</span>
                      <span className="text-gold">+</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">Approach</p>
                <p className="mt-4 text-sm leading-7 text-white/68">
                  I learn best by building complete features: planning the UI, connecting APIs,
                  modeling data, handling errors, and deploying the finished application.
                </p>
              </div>
            </div>
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" }} className="glass-panel rounded-[30px] p-6 sm:rounded-[36px] sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="About"
              title="Full-stack software engineer focused on scalable web applications and SaaS systems."
              description="I build projects that connect responsive frontend screens to secure REST APIs, databases, file uploads, and production deployment workflows."
            />

            <div className="mt-8 space-y-6 text-base leading-8 text-white/70">
              <p>
                I work across React.js, JavaScript, Node.js, Express.js, PostgreSQL,
                MongoDB, Redis, Prisma, Mongoose, Cloudinary, Vercel, and Render.
                My strongest current project is FacilityPro, a multi-tenant facility
                management SaaS platform.
              </p>
              <p>
                I am currently looking for software engineering internship opportunities
                where I can contribute to real product work, improve through code reviews,
                and keep growing in backend architecture, scalable APIs, and cloud deployment.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-gold">Frontend</p>
                <p className="mt-3 text-white/68">
                  Responsive interfaces with strong UX, reusable components, and polished interactions.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-gold">Backend</p>
                <p className="mt-3 text-white/68">
                  REST APIs, authentication, authorization, validation, and server logic with Node.js and Express.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-gold">Databases</p>
                <p className="mt-3 text-white/68">
                  PostgreSQL, MongoDB, Redis, Prisma, and Mongoose for data-backed applications.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-gold">Deployment</p>
                <p className="mt-3 text-white/68">
                  Frontend and backend deployment with Vercel, Render, and environment variables.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
