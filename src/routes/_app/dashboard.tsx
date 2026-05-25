import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import {
  Users, GraduationCap, BookOpen, CalendarCheck2, TrendingUp, Sparkles, ArrowUpRight,
  Clock, MapPin, Trophy, Bell, Activity,
} from "lucide-react";
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts";
import { PageHeader } from "@/components/app-shell";
import { GlassCard, Stat } from "@/components/glass-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

const enrollment = [
  { m: "Jan", a: 820, b: 620 }, { m: "Feb", a: 940, b: 700 }, { m: "Mar", a: 1080, b: 820 },
  { m: "Apr", a: 1200, b: 880 }, { m: "May", a: 1420, b: 1010 }, { m: "Jun", a: 1380, b: 1120 },
  { m: "Jul", a: 1620, b: 1240 }, { m: "Aug", a: 1840, b: 1380 }, { m: "Sep", a: 2100, b: 1480 },
  { m: "Oct", a: 2250, b: 1620 }, { m: "Nov", a: 2480, b: 1780 }, { m: "Dec", a: 2640, b: 1920 },
];
const faculties = [
  { f: "Eng", v: 420 }, { f: "Sci", v: 360 }, { f: "Bus", v: 310 },
  { f: "Arts", v: 220 }, { f: "Med", v: 280 }, { f: "Law", v: 170 },
];
const top = [
  { n: "Maya Sato", g: 3.98, c: "Computer Science", h: "from-violet-500 to-fuchsia-500" },
  { n: "Liam O'Connor", g: 3.95, c: "Mechanical Eng.", h: "from-indigo-500 to-blue-500" },
  { n: "Aïcha Diop", g: 3.92, c: "Molecular Biology", h: "from-pink-500 to-rose-500" },
  { n: "Noah Ferrari", g: 3.89, c: "Economics", h: "from-emerald-500 to-cyan-500" },
];
const activities = [
  { t: "New enrollment", d: "12 students joined CS-204", time: "2m ago", icon: Users },
  { t: "Grades posted", d: "Prof. Chen released midterm results", time: "18m ago", icon: BookOpen },
  { t: "Schedule updated", d: "Room B-203 changed to B-310", time: "1h ago", icon: Clock },
  { t: "Scholarship awarded", d: "5 students received Dean's Award", time: "3h ago", icon: Trophy },
];
const attendance = [{ name: "Attendance", value: 92.4, fill: "url(#g1)" }];

function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Good afternoon, Adelina"
        subtitle="Here's what's happening across Lumina University today."
        actions={
          <>
            <Button variant="outline" className="rounded-xl">Export report</Button>
            <Button className="rounded-xl bg-gradient-violet text-white glow-purple">
              <Sparkles className="h-4 w-4" /> Ask Lumina AI
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total students" value="12,480" delta="+4.2%" icon={Users} accent="violet" />
        <Stat label="Active teachers" value="864" delta="+1.8%" icon={GraduationCap} accent="blue" />
        <Stat label="Open courses" value="312" delta="+12" icon={BookOpen} accent="pink" />
        <Stat label="Attendance rate" value="92.4%" delta="+0.6%" icon={CalendarCheck2} accent="cyan" />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Enrollment growth</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold">+18.4%</span>
                <span className="text-xs text-emerald-400">vs last year</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              {["1M", "6M", "1Y", "ALL"].map((t, i) => (
                <button key={t} className={cn(
                  "rounded-lg px-2.5 py-1 text-xs",
                  i === 2 ? "bg-gradient-violet text-white" : "text-muted-foreground hover:bg-accent/50",
                )}>{t}</button>
              ))}
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollment}>
                <defs>
                  <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: "rgba(20,20,40,0.9)", border: "1px solid rgba(168,85,247,0.4)", borderRadius: 12, color: "white" }} />
                <Area type="monotone" dataKey="a" stroke="#A855F7" strokeWidth={2.5} fill="url(#ga)" />
                <Area type="monotone" dataKey="b" stroke="#4F46E5" strokeWidth={2} fill="url(#gb)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Attendance pulse</div>
          <div className="mt-2 grid place-items-center">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={attendance} startAngle={210} endAngle={-30}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#C084FC" />
                      <stop offset="100%" stopColor="#4F46E5" />
                    </linearGradient>
                  </defs>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "rgba(255,255,255,0.06)" }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="-mt-32 text-center">
              <div className="text-4xl font-bold tracking-tight">92.4%</div>
              <div className="text-xs text-muted-foreground">This week</div>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-2 text-center text-xs">
            {[{ l: "Present", v: "11.5k", c: "text-emerald-400" }, { l: "Late", v: "412", c: "text-amber-400" }, { l: "Absent", v: "568", c: "text-rose-400" }].map((x) => (
              <div key={x.l} className="rounded-xl bg-background/40 p-2">
                <div className={cn("text-sm font-semibold", x.c)}>{x.v}</div>
                <div className="text-muted-foreground">{x.l}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Faculty distribution</div>
            <Badge variant="secondary" className="rounded-full text-[10px]">6 faculties</Badge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={faculties} barSize={28}>
                <defs>
                  <linearGradient id="gb2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#4F46E5" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="f" tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <Tooltip cursor={{ fill: "rgba(168,85,247,0.08)" }} contentStyle={{ background: "rgba(20,20,40,0.9)", border: "1px solid rgba(168,85,247,0.4)", borderRadius: 12, color: "white" }} />
                <Bar dataKey="v" fill="url(#gb2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Top students</div>
            <a className="text-xs text-[color:var(--primary)] hover:underline inline-flex items-center gap-1">View all <ArrowUpRight className="h-3 w-3" /></a>
          </div>
          <div className="mt-4 space-y-3">
            {top.map((s, i) => (
              <div key={s.n} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-accent/30">
                <div className="grid h-7 w-7 place-content-center rounded-lg bg-gradient-violet-soft text-xs font-bold">{i + 1}</div>
                <Avatar className={cn("h-9 w-9 ring-2 ring-[color:var(--primary)]/40 bg-gradient-to-br", s.h)}>
                  <AvatarFallback className="bg-transparent text-xs font-semibold text-white">{s.n.split(" ").map(x => x[0]).join("")}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{s.n}</div>
                  <div className="truncate text-xs text-muted-foreground">{s.c}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-[color:var(--primary)]">{s.g}</div>
                  <div className="text-[10px] text-muted-foreground">GPA</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Recent activity</div>
            <Activity className="h-4 w-4 text-[color:var(--primary)]" />
          </div>
          <div className="mt-4 space-y-3">
            {activities.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.t} className="flex gap-3">
                  <div className="grid h-9 w-9 place-content-center rounded-xl bg-gradient-violet-soft text-[color:var(--primary)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{a.t}</div>
                    <div className="text-xs text-muted-foreground">{a.d}</div>
                  </div>
                  <div className="text-[11px] text-muted-foreground">{a.time}</div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Today's lessons</div>
            <Badge variant="secondary" className="rounded-full text-[10px]">7 upcoming</Badge>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { c: "Advanced Algorithms", t: "10:00 — 11:30", p: "Prof. K. Chen", r: "B-310", g: "from-violet-500/30 to-indigo-500/10" },
              { c: "Quantum Physics II", t: "12:00 — 13:30", p: "Dr. R. Hassan", r: "A-204", g: "from-fuchsia-500/30 to-purple-500/10" },
              { c: "Macroeconomics", t: "14:00 — 15:30", p: "Prof. L. Stein", r: "C-117", g: "from-cyan-500/30 to-blue-500/10" },
              { c: "Digital Design Studio", t: "16:00 — 18:00", p: "M. Park", r: "Lab-12", g: "from-rose-500/30 to-pink-500/10" },
            ].map((l) => (
              <div key={l.c} className={cn("relative overflow-hidden rounded-2xl border border-border/50 p-4 transition-all hover:translate-y-[-2px] hover:ring-glow", "bg-gradient-to-br", l.g)}>
                <div className="flex items-start justify-between">
                  <div className="text-sm font-semibold">{l.c}</div>
                  <span className="inline-flex h-6 items-center rounded-full bg-background/60 px-2 text-[10px]">Today</span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{l.t}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{l.r}</span>
                </div>
                <div className="mt-3 text-xs">{l.p}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Notifications</div>
            <Bell className="h-4 w-4 text-[color:var(--primary)]" />
          </div>
          <div className="mt-4 space-y-2">
            {[
              { t: "Senate meeting agenda updated", d: "Approval needed by Friday", k: "urgent" },
              { t: "5 new applications", d: "Graduate program — review queue", k: "info" },
              { t: "Budget reconciled", d: "Engineering Q3 books closed", k: "success" },
              { t: "Server maintenance", d: "Sunday 02:00 UTC", k: "info" },
            ].map((n) => (
              <div key={n.t} className="rounded-xl border border-border/40 bg-background/30 p-3">
                <div className="flex items-center gap-2">
                  <span className={cn("h-1.5 w-1.5 rounded-full",
                    n.k === "urgent" ? "bg-rose-400" : n.k === "success" ? "bg-emerald-400" : "bg-[color:var(--primary)]")} />
                  <div className="text-sm font-medium">{n.t}</div>
                </div>
                <div className="ml-3.5 text-xs text-muted-foreground">{n.d}</div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-4 w-full rounded-xl">
            <TrendingUp className="h-4 w-4" /> View all activity
          </Button>
        </GlassCard>
      </div>
    </div>
  );
}
