import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { Navbar } from "../components/skillwallet/Navbar";
import { Card, GhostButton, PrimaryButton, ProgressIndicator, SkillChip } from "../components/skillwallet/ui";
import { useApp, type Language } from "../context/AppContext";
import { demoProfile, demoTrustScore } from "../lib/demoData";

export const Route = createFileRoute("/wallet")({
  head: () => ({
    meta: [
      { title: "Your Skill Wallet — Skill Wallet" },
      { name: "description", content: "A polished digital identity built from your conversation." },
    ],
  }),
  component: Wallet,
});

function Wallet() {
  const navigate = useNavigate();
  const { generatedProfile, trustScore, setGeneratedProfile, setTrustScore, selectedLanguage } = useApp();
  const profile = generatedProfile ?? demoProfile;
  const score = trustScore || demoTrustScore;
  const verifyCopy = getVerifyCopy(selectedLanguage);

  useEffect(() => {
    // Hydrate context if user lands directly
    if (!generatedProfile) setGeneratedProfile(demoProfile);
    if (!trustScore) setTrustScore(demoTrustScore);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar
        action={
          <div className="flex items-center gap-3">
            <ProgressIndicator step={4} total={4} />
          </div>
        }
      />
      <main className="mx-auto max-w-[1100px] px-6 pb-20 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
            ✨ Your Skill Wallet is ready
          </span>
          <h1 className="mt-5 text-[28px] font-bold leading-tight tracking-tight md:text-[40px]">
            Meet {profile.name.split(" ")[0]}'s professional identity
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Built entirely from a 5-minute conversation. Share it anywhere.
          </p>
        </motion.div>

        {/* Wallet card */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-8 max-w-[860px]"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-blue-700 p-8 text-white shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)] md:p-10">
            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

            <div className="relative flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/15 text-2xl font-bold backdrop-blur">
                  {profile.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    Skill Wallet
                  </div>
                  <div className="mt-1 text-2xl font-bold tracking-tight">{profile.name}</div>
                  <div className="text-sm text-white/85">
                    {profile.trade} · {profile.location}
                  </div>
                </div>
              </div>

              {/* Trust score */}
              <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                  Trust Score
                </div>
                <div className="mt-1 flex items-end gap-2">
                  <motion.div
                    key={revealed ? "r" : "h"}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-4xl font-bold text-amber-300"
                  >
                    {score}
                  </motion.div>
                  <div className="pb-1.5 text-sm text-white/70">/ 100</div>
                </div>
                <div className="mt-1 text-[11px] text-white/70">Verified via AI conversation</div>
              </div>
            </div>

            <p className="relative mt-6 max-w-xl text-[15px] leading-relaxed text-white/90">
              {profile.headline}
            </p>
          </div>
        </motion.div>

        {/* Detail grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-[1.3fr_1fr]">
          <Card className="p-7">
            <SectionHeading>About</SectionHeading>
            <p className="mt-2.5 text-[15px] leading-relaxed text-foreground">{profile.bio}</p>

            <div className="mt-7">
              <SectionHeading>Skills extracted</SectionHeading>
            </div>
            <div className="mt-3 space-y-2">
              {profile.skills.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.25 }}
                  className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-4 py-3"
                >
                  <div className="font-medium">{s.name}</div>
                  <div className="flex items-center gap-2">
                    <SkillChip
                      tone={
                        s.level === "Expert" ? "success" : s.level === "Intermediate" ? "skill" : "muted"
                      }
                    >
                      {s.level}
                    </SkillChip>
                    <span className="text-xs text-muted-foreground">{s.years}y</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-7">
              <SectionHeading>Past work</SectionHeading>
            </div>
            <div className="mt-3 grid gap-3">
              {profile.pastWork.map((p) => (
                <div key={p.title} className="rounded-xl bg-secondary px-4 py-3.5">
                  <div className="text-sm font-semibold">{p.title}</div>
                  <div className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{p.description}</div>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-5">
            <Card className="p-6">
              <SectionHeading>At a glance</SectionHeading>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Stat label="Experience" value={`${profile.yearsExperience}+ yrs`} />
                <Stat label="Skills" value={`${profile.skills.length}`} />
                <Stat label="Languages" value={`${profile.languages.length}`} />
                <Stat label="Specialities" value={`${profile.specialities.length}`} />
              </div>
            </Card>

            <Card className="p-6">
              <SectionHeading>Languages</SectionHeading>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.languages.map((l) => (
                  <SkillChip key={l}>{l}</SkillChip>
                ))}
              </div>
              <div className="mt-6">
                <SectionHeading>What clients value</SectionHeading>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.specialities.map((l) => (
                  <SkillChip key={l} tone="accent">
                    {l}
                  </SkillChip>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <VerifySkillsSection
                copy={verifyCopy}
                score={score}
                onIncrease={(next) => setTrustScore(next)}
              />
            </Card>

            <Card className="p-6">
              <div className="text-[15px] font-semibold tracking-tight">Share your Skill Wallet</div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Send a clean profile link to anyone — no app required.
              </p>
              <div className="mt-5 flex gap-2">
                <PrimaryButton className="flex-1 py-3 text-sm">Copy link</PrimaryButton>
                <GhostButton>Download</GhostButton>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back to home
          </Link>
          <GhostButton onClick={() => navigate({ to: "/interview" })}>Redo interview</GhostButton>
        </div>
      </main>
    </div>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
      {children}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-secondary px-4 py-3.5">
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-xl font-bold tracking-tight">{value}</div>
    </div>
  );
}