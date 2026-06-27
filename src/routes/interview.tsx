import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Navbar } from "../components/skillwallet/Navbar";
import { Card, PrimaryButton, ProgressIndicator, SkillChip } from "../components/skillwallet/ui";
import { useApp } from "../context/AppContext";
import { demoInterviewScript, demoProfile, demoTrustScore } from "../lib/demoData";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "AI Interview — Skill Wallet" },
      { name: "description", content: "A friendly conversation that captures your skills in minutes." },
    ],
  }),
  component: Interview,
});

function Interview() {
  const navigate = useNavigate();
  const { appendInterview, interviewData, setInterviewData, setGeneratedProfile, setTrustScore, demoMode } = useApp();
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [extracted, setExtracted] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  // Reset on mount
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setInterviewData([]);
    setExtracted([]);
    advance(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [interviewData, typing]);

  function advance(idx: number) {
    if (!demoMode) return;
    const msg = demoInterviewScript[idx];
    if (!msg) return;
    if (msg.role === "ai") {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        appendInterview(msg);
        setStep(idx + 1);
        // auto-send next user message after a beat
        if (demoInterviewScript[idx + 1]?.role === "user") {
          setTimeout(() => advance(idx + 1), 900);
        }
      }, 1100);
    } else {
      appendInterview(msg);
      // capture extracted skill highlights as conversation progresses
      const highlights: Record<number, string> = {
        3: "Trade: Electrician",
        5: "Experience: 12 years",
        7: "Specialty: Wiring, MCB panels",
        9: "Inverter & solar work",
        11: "Value: 6-month warranty",
      };
      if (highlights[idx]) {
        setExtracted((p) => [...p, highlights[idx]]);
      }
      setStep(idx + 1);
      setTimeout(() => advance(idx + 1), 800);
    }
  }

  const finished = step >= demoInterviewScript.length;

  function handleGenerate() {
    setGeneratedProfile(demoProfile);
    setTrustScore(demoTrustScore);
    navigate({ to: "/wallet" });
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar action={<ProgressIndicator step={3} total={4} />} />
      <main className="mx-auto grid max-w-[1200px] gap-6 px-6 pb-24 pt-10 lg:grid-cols-[1.4fr_1fr]">
        {/* Chat */}
        <Card className="flex h-[70vh] flex-col p-0">
          <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-amber-500 text-white">
                ✨
              </div>
              <div>
                <div className="text-sm font-semibold">Saathi</div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Listening
                </div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">Demo conversation</div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
            <AnimatePresence initial={false}>
              {interviewData.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-md bg-primary text-primary-foreground"
                        : "rounded-bl-md bg-secondary text-foreground"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-secondary px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-muted-foreground/60"
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-border/70 px-6 py-4">
            {finished ? (
              <PrimaryButton className="w-full" onClick={handleGenerate}>
                Build my Skill Wallet ✨
              </PrimaryButton>
            ) : (
              <div className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                  🎙
                </span>
                <span>Saathi is guiding the conversation — just listen and respond naturally.</span>
              </div>
            )}
          </div>
        </Card>

        {/* Extraction panel */}
        <div className="space-y-6">
          <Card>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Live extraction
            </div>
            <h2 className="mt-1 text-lg font-semibold">What Saathi is hearing</h2>
            <div className="mt-4 space-y-2">
              {extracted.length === 0 && (
                <div className="rounded-xl bg-secondary px-4 py-6 text-center text-sm text-muted-foreground">
                  Insights will appear as the conversation unfolds…
                </div>
              )}
              <AnimatePresence>
                {extracted.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-sm font-medium text-emerald-800"
                  >
                    <span>✓</span>
                    {h}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Card>

          <Card>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Tips
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <SkillChip tone="accent">Be specific</SkillChip>
              <SkillChip tone="accent">Share examples</SkillChip>
              <SkillChip tone="accent">No wrong answers</SkillChip>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Mention places you've worked, kinds of clients, and anything you're proud of. Saathi
              will ask follow-ups so nothing is missed.
            </p>
          </Card>
        </div>
      </main>
    </div>
  );
}