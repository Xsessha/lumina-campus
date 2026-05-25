import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import {
  Sparkles, ArrowLeft, ArrowRight, Check, User, GraduationCap, Shield, Mail, Lock, IdCard,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/register")({ component: RegisterPage });

const STEPS = ["Role", "Identity", "Account", "Confirm"];

function RegisterPage() {
  const [step, setStep] = React.useState(0);
  const [role, setRole] = React.useState<"student" | "teacher" | "admin">("student");
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#7C3AED] opacity-30 blur-3xl" />
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#4F46E5] opacity-30 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-3xl px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-3">
          <div className="grid h-10 w-10 place-content-center rounded-xl bg-gradient-violet glow-purple">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold">Lumina</span>
        </Link>

        <div className="mt-8 glass-strong rounded-3xl p-8 glow-purple">
          {/* Progress */}
          <div className="flex items-center justify-between">
            {STEPS.map((label, i) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center">
                  <div className={cn(
                    "grid h-9 w-9 place-content-center rounded-full text-xs font-semibold transition-all",
                    i <= step ? "bg-gradient-violet text-white glow-purple" : "bg-muted text-muted-foreground",
                  )}>
                    {i < step ? <Check className="h-4 w-4" /> : i + 1}
                  </div>
                  <span className={cn("mt-2 text-xs", i <= step ? "text-foreground" : "text-muted-foreground")}>{label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="mx-2 h-0.5 flex-1 rounded-full bg-muted">
                    <div className={cn("h-full rounded-full bg-gradient-violet transition-all", i < step ? "w-full" : "w-0")} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-8 min-h-[280px]">
            {step === 0 && (
              <div>
                <h2 className="text-2xl font-bold">Choose your role</h2>
                <p className="text-sm text-muted-foreground">This tailors your dashboard experience.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {([
                    { id: "student", label: "Student", icon: User, desc: "Track courses, grades & schedule" },
                    { id: "teacher", label: "Teacher", icon: GraduationCap, desc: "Manage classes & attendance" },
                    { id: "admin", label: "Admin", icon: Shield, desc: "Operate the university platform" },
                  ] as const).map((r) => {
                    const Icon = r.icon;
                    const active = role === r.id;
                    return (
                      <button key={r.id} onClick={() => setRole(r.id)}
                        className={cn(
                          "rounded-2xl border p-5 text-left transition-all",
                          active ? "border-transparent bg-gradient-violet-soft ring-glow" : "border-border hover:bg-accent/30",
                        )}>
                        <div className={cn("grid h-10 w-10 place-content-center rounded-xl", active ? "bg-gradient-violet text-white" : "bg-muted")}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="mt-3 font-semibold">{r.label}</div>
                        <div className="text-xs text-muted-foreground">{r.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Tell us about you</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Floating label="First name" icon={<User className="h-4 w-4" />} placeholder="Adelina" />
                  <Floating label="Last name" icon={<User className="h-4 w-4" />} placeholder="Brooks" />
                  <Floating label="Student / Staff ID" icon={<IdCard className="h-4 w-4" />} placeholder="LMN-2026-00481" />
                  <Floating label="Faculty" icon={<GraduationCap className="h-4 w-4" />} placeholder="Engineering" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Secure your account</h2>
                <Floating label="University email" icon={<Mail className="h-4 w-4" />} placeholder="you@lumina.edu" />
                <Floating label="Password" type="password" icon={<Lock className="h-4 w-4" />} placeholder="At least 12 characters" />
                <div className="space-y-1">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={cn("h-1.5 flex-1 rounded-full", i <= 3 ? "bg-gradient-violet" : "bg-muted")} />
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground">Strength: Strong · Uppercase, number & symbol detected.</div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5 text-center">
                <div className="mx-auto grid h-16 w-16 place-content-center rounded-full bg-gradient-violet glow-purple">
                  <Check className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold">You're all set</h2>
                <p className="mx-auto max-w-sm text-sm text-muted-foreground">
                  We've created a {role} workspace for you. Confirm your email to activate access.
                </p>
                <Link to="/dashboard" className="inline-flex items-center gap-1 rounded-xl bg-gradient-violet px-5 py-2.5 text-sm font-semibold text-white glow-purple">
                  Enter Lumina <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          {step < 3 && (
            <div className="mt-8 flex items-center justify-between">
              <Button variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button onClick={() => setStep((s) => s + 1)} className="rounded-xl bg-gradient-violet text-white glow-purple">
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already a member?{" "}
          <Link to="/" className="font-medium text-[color:var(--primary)] hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function Floating({ label, icon, ...props }: { label: string; icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
        <Input {...props} className="h-11 rounded-xl bg-background/60 pl-10" />
      </div>
    </label>
  );
}
