import type { ButtonHTMLAttributes, ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

function cx(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };

export function PrimaryButton({ className, children, ...rest }: BtnProps) {
  return (
    <button
      {...rest}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground shadow-[0_4px_14px_rgba(37,99,235,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(37,99,235,0.35)] active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className, children, ...rest }: BtnProps) {
  return (
    <button
      {...rest}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-transparent px-6 py-[14px] text-[15px] font-semibold text-primary transition-all duration-200 hover:bg-primary-soft",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function GhostButton({ className, children, ...rest }: BtnProps) {
  return (
    <button
      {...rest}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Card({
  className,
  children,
  ...rest
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div
      {...rest}
      className={cx(
        "rounded-2xl bg-card p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(15,23,42,0.10)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

export function SkillChip({
  children,
  tone = "skill",
}: {
  children: ReactNode;
  tone?: "skill" | "success" | "accent" | "muted";
}) {
  const tones = {
    skill: "bg-primary-soft text-primary",
    success: "bg-emerald-50 text-emerald-700",
    accent: "bg-accent-soft text-amber-700",
    muted: "bg-secondary text-muted-foreground",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium tracking-[0.01em]",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function ProgressIndicator({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cx(
            "h-1.5 rounded-full transition-all duration-300",
            i < step ? "w-8 bg-primary" : "w-6 bg-border",
          )}
        />
      ))}
    </div>
  );
}