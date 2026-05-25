import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, ArrowLeft, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/access-denied")({ component: AccessDeniedPage });

function AccessDeniedPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-[#7C3AED] opacity-25 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-[#EC4899] opacity-20 blur-3xl" />
      </div>
      <div className="glass-strong relative w-full max-w-lg rounded-3xl p-10 text-center glow-purple">
        <div className="relative mx-auto h-24 w-24">
          <div className="absolute inset-0 animate-ping rounded-full bg-[color:var(--primary)] opacity-20" />
          <div className="absolute inset-2 grid place-content-center rounded-full bg-gradient-violet glow-purple">
            <Lock className="h-9 w-9 text-white" />
          </div>
        </div>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-destructive/15 px-3 py-1 text-xs font-medium text-destructive">
          <ShieldAlert className="h-3.5 w-3.5" /> 403 · Restricted area
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Access denied</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Your role doesn't permit access to this resource. Contact your administrator if you believe this is a mistake.
        </p>
        <Link to="/dashboard" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-violet px-5 py-2.5 text-sm font-semibold text-white glow-purple">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
    </div>
  );
}
