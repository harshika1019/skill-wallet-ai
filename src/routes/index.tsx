import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Navbar } from "../components/skillwallet/Navbar";
import { PrimaryButton, SecondaryButton, Card, SkillChip } from "../components/skillwallet/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skill Wallet — Your skills, recognized." },
      { name: "description", content: "India's skilled workers deserve a digital identity. Speak naturally, and AI builds your professional Skill Wallet — no forms, no jargon." },
      { property: "og:title", content: "Skill Wallet" },
      { property: "og:description", content: "AI-powered digital identity for skilled workers." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Navbar
        action={
          <Link to="/language">
            <PrimaryButton className="px-5 py-2.5 text-sm">Get Started</PrimaryButton>
          </Link>
        }
      />

      <main className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 md:pt-24">
        {/* Hero */}
        <section className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <SkillChip tone="accent">✨ Built for India's skilled workers</SkillChip>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-[52px]">
              Your skills deserve to be{" "}
              <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">
                recognized.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
              Skill Wallet turns a friendly conversation — in Hindi, English, or Hinglish — into a
              beautiful, professional digital identity. No forms. No paperwork. Just your story.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/language">
                <PrimaryButton>Build my Skill Wallet →</PrimaryButton>
              </Link>
              <SecondaryButton>See how it works</SecondaryButton>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-600">✓</span>
                <span>Voice-first</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-600">✓</span>
                <span>3 languages</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-600">✓</span>
                <span>Ready in 5 minutes</span>
              </div>
            </div>
          </motion.div>

          {/* Mock wallet preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/10 via-amber-200/30 to-transparent blur-2xl" />
            <Card className="relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Skill Wallet
                  </div>
                  <div className="mt-1 text-xl font-bold tracking-tight">Ramesh Kumar</div>
                  <div className="text-sm text-muted-foreground">Master Electrician · Jaipur</div>
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground font-bold">
                  RK
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-primary-soft p-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  82
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-primary">Trust Score</div>
                  <div className="text-xs text-muted-foreground">Verified by AI conversation</div>
                </div>
              </div>

              <div className="mt-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Top skills
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <SkillChip>House Wiring · 12y</SkillChip>
                  <SkillChip>MCB Panels · 10y</SkillChip>
                  <SkillChip>Inverter Setup · 6y</SkillChip>
                  <SkillChip tone="muted">+3 more</SkillChip>
                </div>
              </div>
            </Card>
          </motion.div>
        </section>

        {/* How it works */}
        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">How it works</h2>
          <p className="mt-2 text-muted-foreground">Three simple steps. No paperwork.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Pick your language", d: "Hindi, English, or Hinglish — speak the way you already speak." },
              { n: "02", t: "Have a 5-min chat", d: "Our AI asks friendly questions about your work and experience." },
              { n: "03", t: "Get your Skill Wallet", d: "A polished, shareable profile that proves what you can do." },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                <Card>
                  <div className="text-sm font-bold text-amber-600">{s.n}</div>
                  <div className="mt-2 text-lg font-semibold">{s.t}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
