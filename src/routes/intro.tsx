import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Navbar } from "../components/skillwallet/Navbar";
import { Card, PrimaryButton, ProgressIndicator } from "../components/skillwallet/ui";

export const Route = createFileRoute("/intro")({
  head: () => ({
    meta: [
      { title: "Meet your AI interviewer — Skill Wallet" },
      { name: "description", content: "A friendly 5-minute chat to capture your skills and experience." },
    ],
  }),
  component: Intro,
});

function Intro() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar action={<ProgressIndicator step={2} total={4} />} />
      <main className="mx-auto max-w-[760px] px-6 pb-24 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="text-[13px] font-semibold uppercase tracking-wider text-primary">
            Step 2 of 4
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Meet your AI interviewer
          </h1>
          <p className="mt-3 text-[17px] text-muted-foreground">
            No tests. No tricky questions. Just a friendly chat about your work — like talking to a
            knowledgeable friend.
          </p>
        </motion.div>

        <Card className="mt-10">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-amber-500 text-2xl text-white shadow-md">
              ✨
            </div>
            <div>
              <div className="text-lg font-semibold">Saathi</div>
              <div className="text-sm text-muted-foreground">Your AI interview assistant</div>
            </div>
          </div>
          <div className="mt-6 grid gap-3 text-sm">
            {[
              { i: "🕒", t: "Takes about 5 minutes" },
              { i: "💬", t: "Speak or type in your chosen language" },
              { i: "🧠", t: "AI listens carefully and asks follow-ups" },
              { i: "🔒", t: "Your data stays yours — always" },
            ].map((b) => (
              <div key={b.t} className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3">
                <span className="text-xl">{b.i}</span>
                <span className="font-medium">{b.t}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="mt-10 flex items-center justify-between">
          <Link to="/language" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back
          </Link>
          <PrimaryButton onClick={() => navigate({ to: "/interview" })}>
            Start the conversation →
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
}