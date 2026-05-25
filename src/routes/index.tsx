import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import {
  Sparkles, Mail, Lock, Github, Chrome, Apple, GraduationCap, ArrowRight, ShieldCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/")({ component: LoginPage });

function LoginPage() {
  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      {/* Left hero */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-violet" />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#A855F7] opacity-30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[#4F46E5] opacity-40 blur-3xl" />
        <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:24px_24px] opacity-30" />
        <div className="relative flex h-full flex-col p-12 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-content-center rounded-2xl bg-white/15 backdrop-blur">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wider">LUMINA</div>
              <div className="text-[11px] uppercase tracking-[0.22em] opacity-70">University ERP</div>
            </div>
          </div>

          <div className="mt-auto space-y-6">
            <div className="animate-floaty inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Now powering 240+ campuses worldwide
            </div>
            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight">
              The operating system <br /> for modern universities.
            </h2>
            <p className="max-w-md text-white/80">
              Schedules, attendance, grading, faculty and AI-powered analytics — all under one luxurious roof.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                { k: "12,480", v: "Students" },
                { k: "98.4%", v: "Uptime SLA" },
                { k: "3.87", v: "Avg GPA" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                  <div className="text-2xl font-bold">{s.k}</div>
                  <div className="text-[11px] uppercase tracking-wider opacity-70">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="relative flex items-center justify-center p-6">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-[color:var(--primary)] opacity-20 blur-3xl lg:hidden" />
        <div className="relative w-full max-w-md">
          <div className="glass-strong rounded-3xl p-8 glow-purple">
            <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-[color:var(--primary)]" />
              Secure sign-in · SSO enabled
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to your Lumina workspace.</p>

            <form className="mt-7 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <Field label="University email" icon={<Mail className="h-4 w-4" />}>
                <Input type="email" placeholder="you@lumina.edu" className="h-11 rounded-xl bg-background/60 pl-10" />
              </Field>
              <Field label="Password" icon={<Lock className="h-4 w-4" />}>
                <Input type="password" placeholder="••••••••" className="h-11 rounded-xl bg-background/60 pl-10" />
              </Field>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <Checkbox /> Remember me
                </label>
                <a className="text-[color:var(--primary)] hover:underline" href="#">Forgot password?</a>
              </div>
              <Button className="h-11 w-full rounded-xl bg-gradient-violet text-white glow-purple">
                Sign in <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-wider text-muted-foreground">
              <div className="h-px flex-1 bg-border" /> or continue with <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[Chrome, Apple, Github].map((I, i) => (
                <button key={i} className="glass flex h-11 items-center justify-center rounded-xl transition hover:bg-accent">
                  <I className="h-4 w-4" />
                </button>
              ))}
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              New to Lumina?{" "}
              <Link to="/register" className="font-medium text-[color:var(--primary)] hover:underline">Create an account</Link>
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 text-xs text-muted-foreground">
            <GraduationCap className="h-3.5 w-3.5" />
            By signing in, you agree to our Terms and Privacy.
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
        {children}
      </div>
    </label>
  );
}
