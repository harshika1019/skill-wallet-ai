import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function Navbar({ action }: { action?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path d="M4 7h16v10H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M4 11h16" stroke="currentColor" strokeWidth="2" />
              <circle cx="16" cy="14" r="1.2" fill="currentColor" />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-foreground">Skill Wallet</span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Your skills, recognized</span>
          </div>
        </Link>
        <div>{action}</div>
      </div>
    </header>
  );
}