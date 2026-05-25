import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, BookOpen, Trophy, Activity, GraduationCap, Download } from "lucide-react";
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import { PageHeader } from "@/components/app-shell";
import { GlassCard } from "@/components/glass-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/students/$id")({ component: StudentDetails });

const trend = Array.from({ length: 12 }, (_, i) => ({ m: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i], v: 3 + Math.sin(i / 2) * 0.4 + (i / 30) }));
const courses = [
  { c: "Advanced Algorithms", code: "CS-401", t: "Prof. K. Chen", g: "A", p: 92 },
  { c: "Distributed Systems", code: "CS-415", t: "Dr. R. Hassan", g: "A-", p: 88 },
  { c: "Linear Algebra", code: "MA-201", t: "M. Yusupova", g: "B+", p: 84 },
  { c: "Technical Writing", code: "EN-110", t: "L. Hartwell", g: "A", p: 95 },
];

function StudentDetails() {
  const { id } = Route.useParams();
  return (
    <div>
      <Link to="/students" className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to students
      </Link>
      <PageHeader
        title="Student profile"
        subtitle={`Reference · ${id}`}
        actions={
          <>
            <Button variant="outline" className="rounded-xl"><Download className="h-4 w-4" /> Transcript</Button>
            <Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Mail className="h-4 w-4" /> Message</Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <Avatar className="h-24 w-24 ring-4 ring-[color:var(--primary)]/40">
                <AvatarFallback className="bg-gradient-violet text-2xl text-white">MS</AvatarFallback>
              </Avatar>
              <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-card bg-emerald-400" />
            </div>
            <h2 className="mt-4 text-xl font-bold">Maya Sato</h2>
            <p className="text-sm text-muted-foreground">Computer Science · Year 3</p>
            <div className="mt-2 flex gap-1.5">
              <Badge className="rounded-full bg-gradient-violet">Dean's List</Badge>
              <Badge variant="secondary" className="rounded-full">Scholarship</Badge>
            </div>
            <div className="mt-6 grid w-full grid-cols-3 gap-2 text-center text-xs">
              {[
                { l: "GPA", v: "3.98" },
                { l: "Credits", v: "94/120" },
                { l: "Rank", v: "#1" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-background/40 p-3">
                  <div className="text-base font-bold text-[color:var(--primary)]">{s.v}</div>
                  <div className="text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 space-y-2 text-sm">
            {[
              { i: Mail, t: "maya.sato@lumina.edu" },
              { i: Phone, t: "+1 (555) 209-1188" },
              { i: MapPin, t: "Dormitory · Tower B, 412" },
              { i: Calendar, t: "Enrolled Sep 2023" },
            ].map((x) => (
              <div key={x.t} className="flex items-center gap-3 rounded-xl bg-background/30 p-3">
                <x.i className="h-4 w-4 text-[color:var(--primary)]" />
                <span className="text-xs">{x.t}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">GPA trajectory</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold">3.98</span>
                <span className="text-xs text-emerald-400">+0.12 this term</span>
              </div>
            </div>
            <Badge variant="secondary" className="rounded-full">12 months</Badge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="gpaG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <YAxis domain={[2.5, 4]} tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: "rgba(20,20,40,0.9)", border: "1px solid rgba(168,85,247,0.4)", borderRadius: 12, color: "white" }} />
                <Area type="monotone" dataKey="v" stroke="#A855F7" strokeWidth={2.5} fill="url(#gpaG)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { l: "Attendance", v: "97%", c: "emerald" },
              { l: "Assignments", v: "42/45", c: "violet" },
              { l: "Engagement", v: "A+", c: "pink" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl bg-gradient-violet-soft p-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                <div className="mt-1 text-2xl font-bold">{s.v}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold">Enrolled courses</div>
            <Badge variant="secondary" className="rounded-full text-[10px]">{courses.length} active</Badge>
          </div>
          <div className="space-y-2">
            {courses.map((c) => (
              <div key={c.code} className="flex items-center gap-3 rounded-xl border border-border/40 bg-background/30 p-3">
                <div className="grid h-10 w-10 place-content-center rounded-xl bg-gradient-violet-soft text-[color:var(--primary)]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{c.c}</div>
                  <div className="text-xs text-muted-foreground">{c.code} · {c.t}</div>
                </div>
                <div className="hidden w-40 sm:block">
                  <div className="h-1.5 overflow-hidden rounded-full bg-background/60">
                    <div className="h-full rounded-full bg-gradient-violet" style={{ width: `${c.p}%` }} />
                  </div>
                </div>
                <div className="grid h-8 w-10 place-content-center rounded-lg bg-gradient-violet text-xs font-bold text-white">{c.g}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold">Activity timeline</div>
            <Activity className="h-4 w-4 text-[color:var(--primary)]" />
          </div>
          <ol className="relative space-y-4 border-l border-border/40 pl-5">
            {[
              { t: "Submitted CS-401 final", d: "Today, 10:24", i: BookOpen },
              { t: "Won hackathon (1st place)", d: "Yesterday", i: Trophy },
              { t: "Joined Quantum Club", d: "3 days ago", i: GraduationCap },
              { t: "Attendance milestone 97%", d: "Last week", i: Activity },
            ].map((x) => (
              <li key={x.t} className="relative">
                <span className="absolute -left-[27px] grid h-5 w-5 place-content-center rounded-full bg-gradient-violet ring-4 ring-card glow-purple">
                  <x.i className="h-2.5 w-2.5 text-white" />
                </span>
                <div className="text-sm font-medium">{x.t}</div>
                <div className="text-xs text-muted-foreground">{x.d}</div>
              </li>
            ))}
          </ol>
        </GlassCard>
      </div>
    </div>
  );
}
