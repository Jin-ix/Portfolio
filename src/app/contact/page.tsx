import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PROFILE } from "@/data/profile";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Jinix Chacko — engineering roles, research collaboration and AI project inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="08"
        kicker="Open Frequency"
        title="Let's Build Something"
        description="Open to engineering roles, research collaboration and applied AI projects. The fastest paths are below."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        {/* Direct channels */}
        <div className="space-y-4">
          <Reveal>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex items-center justify-between rounded-2xl border border-ink/8 bg-charcoal p-6 transition-all hover:border-ember/50 hover:bg-graphite"
            >
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-smoke uppercase">Email</p>
                <p className="mt-1.5 font-display text-lg text-bone transition-colors group-hover:text-ember">
                  {PROFILE.email}
                </p>
              </div>
              <span aria-hidden className="text-ash transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.06}>
            <a
              href={PROFILE.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-ink/8 bg-charcoal p-6 transition-all hover:border-ember/50 hover:bg-graphite"
            >
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-smoke uppercase">
                  LinkedIn
                </p>
                <p className="mt-1.5 font-display text-lg text-bone transition-colors group-hover:text-ember">
                  /in/jinixchacko
                </p>
              </div>
              <span aria-hidden className="text-ash transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <a
              href={PROFILE.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-ink/8 bg-charcoal p-6 transition-all hover:border-ember/50 hover:bg-graphite"
            >
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-smoke uppercase">GitHub</p>
                <p className="mt-1.5 font-display text-lg text-bone transition-colors group-hover:text-ember">
                  @Jin-ix
                </p>
              </div>
              <span aria-hidden className="text-ash transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.18}>
            <a
              href={PROFILE.resumePath}
              download
              className="group flex items-center justify-between rounded-2xl border border-ember/40 bg-ember/[0.07] p-6 transition-all hover:bg-ember/[0.12]"
            >
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-ember uppercase">
                  Resume
                </p>
                <p className="mt-1.5 font-display text-lg text-bone">Download PDF ↓</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="pt-4 text-xs leading-relaxed text-smoke">
              {PROFILE.location} · Available for remote and hybrid opportunities
            </p>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1}>
          <ContactForm email={PROFILE.email} />
        </Reveal>
      </div>
    </div>
  );
}
