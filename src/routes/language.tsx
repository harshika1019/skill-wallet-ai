import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Navbar } from "../components/skillwallet/Navbar";
import { Card, ProgressIndicator, PrimaryButton } from "../components/skillwallet/ui";
import { useApp, type Language } from "../context/AppContext";

export const Route = createFileRoute("/language")({
  head: () => ({
    meta: [
      { title: "Choose your language — Skill Wallet" },
      { name: "description", content: "Pick your preferred language to start your Skill Wallet conversation." },
    ],
  }),
  component: LanguagePage,
});

const LANGS: { id: Language; name: string; native: string; flag: string; sample: string }[] = [
  { id: "hi", name: "Hindi", native: "हिन्दी", flag: "🇮🇳", sample: "अपनी भाषा में बात करें" },
  { id: "en", name: "English", native: "English", flag: "🌐", sample: "Speak in your own words" },
  { id: "hinglish", name: "Hinglish", native: "Hinglish", flag: "✨", sample: "Mix Hindi aur English freely" },
];

function LanguagePage() {
  const navigate = useNavigate();
  const { selectedLanguage, setSelectedLanguage } = useApp();

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar action={<ProgressIndicator step={1} total={4} />} />
      <main className="mx-auto max-w-[800px] px-6 pb-24 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="text-[13px] font-semibold uppercase tracking-wider text-primary">
            Step 1 of 4
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Which language feels most natural?
          </h1>
          <p className="mt-3 text-[17px] text-muted-foreground">
            Don't worry — you can switch any time. Speak the way you already speak.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4">
          {LANGS.map((l, i) => {
            const active = selectedLanguage === l.id;
            return (
              <motion.button
                key={l.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                onClick={() => setSelectedLanguage(l.id)}
                className={`group rounded-2xl border-2 bg-card p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(15,23,42,0.10)] ${
                  active
                    ? "border-primary shadow-[0_6px_24px_rgba(37,99,235,0.18)]"
                    : "border-transparent shadow-[0_2px_12px_rgba(15,23,42,0.06)]"
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary-soft text-2xl">
                    {l.flag}
                  </div>
                  <div className="flex-1">
                    <div className="text-xl font-semibold tracking-tight">{l.native}</div>
                    <div className="mt-0.5 text-sm text-muted-foreground">{l.sample}</div>
                  </div>
                  <div
                    className={`grid h-7 w-7 place-items-center rounded-full border-2 transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-transparent group-hover:border-primary/40"
                    }`}
                  >
                    ✓
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <PrimaryButton
            disabled={!selectedLanguage}
            onClick={() => navigate({ to: "/intro" })}
          >
            Continue →
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
}