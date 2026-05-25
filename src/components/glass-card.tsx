import * as React from "react";
import { cn } from "@/lib/utils";

export function GlassCard({ className, children, glow = false, ...props }: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }) {
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-2xl p-5 transition-all hover:translate-y-[-2px]",
        glow && "ring-glow",
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-violet opacity-10 blur-3xl" />
      {children}
    </div>
  );
}

export function Stat({ label, value, delta, icon: Icon, accent = "violet" }: {
  label: string; value: string; delta?: string; icon: React.ComponentType<{ className?: string }>; accent?: "violet" | "blue" | "pink" | "cyan";
}) {
  const accents: Record<string, string> = {
    violet: "from-[#7C3AED] to-[#4F46E5]",
    blue: "from-[#4F46E5] to-[#2563EB]",
    pink: "from-[#A855F7] to-[#EC4899]",
    cyan: "from-[#06B6D4] to-[#7C3AED]",
  };
  return (
    <GlassCard>
      <div className="flex items-center justify-between">
        <div className={cn("grid h-11 w-11 place-content-center rounded-xl bg-gradient-to-br text-white shadow-lg", accents[accent])}>
          <Icon className="h-5 w-5" />
        </div>
        {delta && (
          <span className="rounded-full bg-[color:var(--primary)]/10 px-2 py-0.5 text-[11px] font-semibold text-[color:var(--primary)]">
            {delta}
          </span>
        )}
      </div>
      <div className="mt-5">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-1 text-3xl font-bold tracking-tight">{value}</div>
      </div>
    </GlassCard>
  );
}
