import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { User, Shield, Bell, Palette, Smartphone, Trash2, Check, Sun, Moon, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toggleTheme, getTheme } from "@/lib/theme";

export const Route = createFileRoute("/_app/settings")({ component: SettingsPage });

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "devices", label: "Devices", icon: Smartphone },
];

function SettingsPage() {
  const [tab, setTab] = React.useState("profile");
  const [theme, setTheme] = React.useState<"dark" | "light">("dark");
  React.useEffect(() => setTheme(getTheme()), []);
  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your workspace and preferences" />
      <div className="grid gap-4 xl:grid-cols-[260px_1fr]">
        <GlassCard className="p-3 xl:p-3">
          <nav className="space-y-1">
            {TABS.map((t) => {
              const I = t.icon;
              const active = tab === t.id;
              return (
                <button key={t.id} onClick={() => setTab(t.id)} className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                  active ? "bg-gradient-violet text-white glow-purple" : "text-muted-foreground hover:bg-accent/40",
                )}>
                  <I className="h-4 w-4" /> {t.label}
                </button>
              );
            })}
          </nav>
        </GlassCard>

        <div className="space-y-4">
          {tab === "profile" && (
            <GlassCard>
              <div className="mb-4 font-semibold">Profile information</div>
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 ring-4 ring-[color:var(--primary)]/40">
                  <AvatarFallback className="bg-gradient-violet text-2xl text-white">AB</AvatarFallback>
                </Avatar>
                <div>
                  <Button size="sm" className="rounded-xl bg-gradient-violet text-white">Upload new</Button>
                  <Button size="sm" variant="ghost" className="rounded-xl"><Trash2 className="h-4 w-4" /> Remove</Button>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" defaultValue="Adelina Brooks" />
                <Field label="Email" defaultValue="adelina@lumina.edu" />
                <Field label="Faculty" defaultValue="Engineering" />
                <Field label="Role" defaultValue="Dean" />
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="ghost" className="rounded-xl">Cancel</Button>
                <Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Check className="h-4 w-4" /> Save changes</Button>
              </div>
            </GlassCard>
          )}

          {tab === "security" && (
            <GlassCard>
              <div className="mb-4 font-semibold">Account security</div>
              <div className="space-y-3">
                <Toggle title="Two-factor authentication" desc="Add an extra layer of protection." defaultChecked />
                <Toggle title="Single sign-on (SSO)" desc="Use your university SSO to sign in." defaultChecked />
                <Toggle title="Login alerts" desc="Email me about unusual sign-ins." />
                <Toggle title="Session lock after 10min" desc="Auto-lock workspace when idle." />
              </div>
            </GlassCard>
          )}

          {tab === "notifications" && (
            <GlassCard>
              <div className="mb-4 font-semibold">Notification preferences</div>
              <div className="space-y-3">
                <Toggle title="Real-time SignalR alerts" desc="Live academic & schedule updates." defaultChecked />
                <Toggle title="Weekly digest" desc="Summary every Monday 8 AM." defaultChecked />
                <Toggle title="Mobile push" desc="Send to my registered devices." />
                <Toggle title="AI insights" desc="Recommended actions from Lumina AI." defaultChecked />
              </div>
            </GlassCard>
          )}

          {tab === "appearance" && (
            <GlassCard>
              <div className="mb-4 font-semibold">Appearance & theme</div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => { if (theme !== "dark") { toggleTheme(); setTheme("dark"); } }}
                  className={cn("relative overflow-hidden rounded-2xl border p-5 text-left transition", theme === "dark" ? "border-transparent ring-glow" : "border-border")}>
                  <div className="absolute inset-0 bg-gradient-violet opacity-10" />
                  <div className="relative">
                    <Moon className="h-5 w-5 text-[color:var(--primary)]" />
                    <div className="mt-2 font-semibold">Cyber Dark</div>
                    <div className="text-xs text-muted-foreground">Futuristic glassmorphism, glowing purple</div>
                  </div>
                </button>
                <button
                  onClick={() => { if (theme !== "light") { toggleTheme(); setTheme("light"); } }}
                  className={cn("relative overflow-hidden rounded-2xl border p-5 text-left transition", theme === "light" ? "border-transparent ring-glow" : "border-border")}>
                  <Sun className="h-5 w-5 text-[color:var(--primary)]" />
                  <div className="mt-2 font-semibold">Academic Light</div>
                  <div className="text-xs text-muted-foreground">Clean white surfaces, lavender shadows</div>
                </button>
              </div>
              <div className="mt-6">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Accent</div>
                <div className="mt-3 flex flex-wrap gap-3">
                  {["#7C3AED", "#8B5CF6", "#A855F7", "#6D28D9", "#4F46E5", "#EC4899"].map((c, i) => (
                    <button key={c} className={cn("h-9 w-9 rounded-xl ring-2 transition", i === 0 ? "ring-white" : "ring-transparent")} style={{ background: c, boxShadow: `0 0 24px -4px ${c}` }} />
                  ))}
                </div>
              </div>
            </GlassCard>
          )}

          {tab === "devices" && (
            <GlassCard>
              <div className="mb-4 font-semibold">Connected devices</div>
              <div className="space-y-3">
                {[
                  { d: "MacBook Pro · Safari", l: "Tbilisi, GE", t: "Now", a: true },
                  { d: "iPhone 16 · Lumina app", l: "Tbilisi, GE", t: "2h ago", a: false },
                  { d: "Office workstation · Edge", l: "Campus B-410", t: "Yesterday", a: false },
                ].map((x) => (
                  <div key={x.d} className="flex items-center gap-4 rounded-xl border border-border/40 bg-background/30 p-4">
                    <div className="grid h-10 w-10 place-content-center rounded-xl bg-gradient-violet-soft text-[color:var(--primary)]">
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{x.d}</div>
                      <div className="text-xs text-muted-foreground">{x.l} · {x.t}</div>
                    </div>
                    {x.a ? <Badge className="rounded-full bg-emerald-500/20 text-emerald-400">Active</Badge> : <Button variant="ghost" size="sm">Sign out</Button>}
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4 w-full rounded-xl"><Sparkles className="h-4 w-4" /> Trust new device</Button>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <Input {...props} className="h-10 rounded-xl bg-background/60" />
    </label>
  );
}

function Toggle({ title, desc, defaultChecked }: { title: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border/40 bg-background/30 p-4">
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
