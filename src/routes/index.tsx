import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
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
              <SecondaryButton
                onClick={() =>
                  document
                    .getElementById("how-it-works")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                See how it works
              </SecondaryButton>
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
        <section id="how-it-works" className="mt-24 scroll-mt-24">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">How it works</h2>
          <p className="mt-2 text-muted-foreground">Three simple steps. No paperwork.</p>
          <HowItWorks />
        </section>
      </main>
    </div>
  );
}

const STEPS = [
  { n: "01", t: "Pick your language", d: "Hindi, English, or Hinglish — speak the way you already speak." },
  { n: "02", t: "Have a 5-min chat", d: "Our AI asks friendly questions about your work and experience." },
  { n: "03", t: "Get your Skill Wallet", d: "A polished, shareable profile that proves what you can do." },
];

function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => {
          const isActive = i === active;
          return (
            <motion.button
              key={s.n}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className={`rounded-2xl border-2 p-6 text-left transition-colors duration-200 ${
                isActive
                  ? "border-primary bg-primary-soft shadow-[0_8px_24px_rgba(37,99,235,0.18)]"
                  : "border-transparent bg-card shadow-[0_2px_12px_rgba(15,23,42,0.06)] hover:border-primary/30"
              }`}
              aria-pressed={isActive}
            >
              <div className="flex items-center justify-between">
                <div className={`text-sm font-bold ${isActive ? "text-primary" : "text-amber-600"}`}>
                  {s.n}
                </div>
                {isActive && (
                  <motion.span
                    layoutId="hiw-dot"
                    className="h-2 w-2 rounded-full bg-primary"
                  />
                )}
              </div>
              <div className="mt-2 text-lg font-semibold">{s.t}</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </motion.button>
          );
        })}
      </div>

      <div className="relative mt-8 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary-soft/50 via-background to-accent-soft/40 p-6 md:p-10 min-h-[340px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {active === 0 && <PreviewLanguage />}
            {active === 1 && <PreviewChat />}
            {active === 2 && <PreviewWallet />}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

function PreviewLanguage() {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Step 1
        </div>
        <div className="mt-1 text-2xl font-bold tracking-tight">Speak the way you speak.</div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Hindi", "English", "Hinglish"].map((l) => (
            <SkillChip key={l}>{l}</SkillChip>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center gap-4">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="grid h-20 w-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(37,99,235,0.35)]"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <path d="M12 17v4" />
          </svg>
        </motion.div>
        <div className="relative rounded-2xl bg-card px-4 py-3 text-sm shadow-[0_2px_12px_rgba(15,23,42,0.08)]">
          <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-card" />
          “Tell me about your work.”
        </div>
      </div>
    </div>
  );
}

function PreviewChat() {
  const msgs: { role: "ai" | "user"; t: string }[] = [
    { role: "ai", t: "Namaste! What kind of work do you do?" },
    { role: "user", t: "Main electrician hoon. 12 saal ka experience hai." },
    { role: "ai", t: "Wonderful. What's your specialty?" },
    { role: "user", t: "House wiring aur MCB panels mostly." },
  ];
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Step 2
        </div>
        <div className="mt-1 text-2xl font-bold tracking-tight">A 5-minute conversation.</div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Our AI listens, asks the right follow-ups, and quietly extracts your skills in the background.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-primary shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            ✨
          </motion.span>
          AI extracting skills…
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
              m.role === "ai"
                ? "self-start bg-card text-foreground shadow-[0_2px_12px_rgba(15,23,42,0.06)]"
                : "self-end bg-primary text-primary-foreground"
            }`}
          >
            {m.t}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PreviewWallet() {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Step 3
        </div>
        <div className="mt-1 text-2xl font-bold tracking-tight">Your Skill Wallet, ready to share.</div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A polished, professional profile. Share a link or download a PDF.
        </p>
      </div>
      <Card className="bg-card">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Skill Wallet
            </div>
            <div className="mt-1 text-lg font-bold tracking-tight">Ramesh Kumar</div>
            <div className="text-xs text-muted-foreground">Master Electrician · Jaipur</div>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
            82
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <SkillChip>House Wiring</SkillChip>
          <SkillChip>MCB Panels</SkillChip>
          <SkillChip tone="muted">+3</SkillChip>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" className="flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
            Copy link
          </button>
          <button type="button" className="flex-1 rounded-lg border-2 border-primary px-3 py-2 text-xs font-semibold text-primary">
            Download
          </button>
        </div>
      </Card>
    </div>
  );
}
