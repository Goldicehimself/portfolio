import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Goldicehimself", icon: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com/in/golden-isioma", icon: "IN" },
  { label: "Email", href: "mailto:isiomagolden18@gmail.com", icon: "@" },
  { label: "Phone", href: "tel:+2349071943572", icon: "PH" },
  { label: "Resume", href: "/Golden-cv/Cv_R.pdf", icon: "CV" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[36px] p-8 sm:p-10">
            <SectionHeading
              eyebrow="Contact"
              title="Open to internship opportunities."
              description="Based in Lagos, Nigeria and looking for a software engineering internship where I can contribute to real projects, learn from an engineering team, and keep growing through practical work."
            />

            <div className="mt-10 space-y-5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between rounded-[22px] border border-white/10 bg-black/20 px-5 py-4 text-sm uppercase tracking-[0.2em] text-white/72 transition hover:border-gold/40 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-semibold tracking-[0.18em] text-gold">
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <span aria-hidden="true">{">"}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-white/8 to-white/[0.03] p-8 shadow-card sm:p-10">
            <form
              className="space-y-5"
              action="mailto:isiomagolden18@gmail.com"
              method="post"
              encType="text/plain"
            >
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-white/70">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-[20px] border border-white/10 bg-black/25 px-5 py-4 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-white/70">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-[20px] border border-white/10 bg-black/25 px-5 py-4 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-white/70">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about the internship role or opportunity."
                  className="w-full rounded-[20px] border border-white/10 bg-black/25 px-5 py-4 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-sm leading-7 text-white/55">
                  Typical response time: within 1 to 2 business days.
                </p>
                <Button>Send Inquiry</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
