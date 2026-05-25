import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { Search, Filter, Plus, MoreHorizontal, ArrowUpDown, Mail, Eye, Users, GraduationCap, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard, Stat } from "@/components/glass-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/students")({ component: StudentsPage });

const ROWS = [
  { id: "s_001", n: "Maya Sato", e: "maya.sato@lumina.edu", f: "Engineering", g: "B-203", gpa: 3.98, att: 97, s: "Active" },
  { id: "s_002", n: "Liam O'Connor", e: "liam.oc@lumina.edu", f: "Engineering", g: "B-204", gpa: 3.95, att: 95, s: "Active" },
  { id: "s_003", n: "Aïcha Diop", e: "aicha.d@lumina.edu", f: "Science", g: "S-110", gpa: 3.92, att: 94, s: "Active" },
  { id: "s_004", n: "Noah Ferrari", e: "noah.f@lumina.edu", f: "Business", g: "B-118", gpa: 3.89, att: 91, s: "Active" },
  { id: "s_005", n: "Hana Park", e: "hana.p@lumina.edu", f: "Arts", g: "A-007", gpa: 3.74, att: 88, s: "Probation" },
  { id: "s_006", n: "Diego Alvarez", e: "diego.a@lumina.edu", f: "Engineering", g: "B-203", gpa: 3.68, att: 86, s: "Active" },
  { id: "s_007", n: "Sara Lindgren", e: "sara.l@lumina.edu", f: "Medicine", g: "M-002", gpa: 3.81, att: 92, s: "Active" },
  { id: "s_008", n: "Kenji Watanabe", e: "kenji.w@lumina.edu", f: "Science", g: "S-110", gpa: 3.55, att: 80, s: "Active" },
];

function StudentsPage() {
  const [q, setQ] = React.useState("");
  const filtered = ROWS.filter((r) => r.n.toLowerCase().includes(q.toLowerCase()) || r.e.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader
        title="Students"
        subtitle="12,480 enrolled · 4 faculties · 312 active groups"
        actions={
          <>
            <Button variant="outline" className="rounded-xl"><Filter className="h-4 w-4" /> Filters</Button>
            <Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Plus className="h-4 w-4" /> New student</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total enrolled" value="12,480" delta="+182" icon={Users} accent="violet" />
        <Stat label="New this term" value="1,204" delta="+12%" icon={GraduationCap} accent="blue" />
        <Stat label="Avg GPA" value="3.42" delta="+0.08" icon={TrendingUp} accent="pink" />
        <Stat label="On scholarship" value="1,876" delta="+5.4%" icon={GraduationCap} accent="cyan" />
      </div>

      <GlassCard className="mt-6 p-0">
        <div className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email…" className="h-10 rounded-xl bg-background/60 pl-9" />
          </div>
          {["All", "Engineering", "Science", "Business", "Arts", "Medicine"].map((c, i) => (
            <button key={c} className={cn("rounded-full px-3 py-1.5 text-xs transition", i === 0 ? "bg-gradient-violet text-white glow-purple" : "bg-background/40 text-muted-foreground hover:text-foreground")}>{c}</button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-background/60 backdrop-blur">
              <tr className="border-y border-border/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                {["Student", "Faculty", "Group", "GPA", "Attendance", "Status", ""].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    <span className="inline-flex items-center gap-1">{h} {h && h !== "" && <ArrowUpDown className="h-3 w-3 opacity-40" />}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b border-border/30 transition hover:bg-accent/20">
                  <td className="px-4 py-3">
                    <Link to="/students/$id" params={{ id: r.id }} className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 ring-2 ring-[color:var(--primary)]/30">
                        <AvatarFallback className="bg-gradient-violet text-xs text-white">{r.n.split(" ").map(x => x[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{r.n}</div>
                        <div className="text-xs text-muted-foreground">{r.e}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3">{r.f}</td>
                  <td className="px-4 py-3"><Badge variant="secondary" className="rounded-full">{r.g}</Badge></td>
                  <td className="px-4 py-3"><span className="font-semibold text-[color:var(--primary)]">{r.gpa}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-background/60">
                        <div className="h-full rounded-full bg-gradient-violet" style={{ width: `${r.att}%` }} />
                      </div>
                      <span className="text-xs">{r.att}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      r.s === "Active" ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400",
                    )}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {r.s}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Mail className="h-4 w-4" /></Button>
                      <Link to="/students/$id" params={{ id: r.id }}>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
                      </Link>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 text-xs text-muted-foreground">
          <span>Showing 1–{filtered.length} of 12,480</span>
          <div className="flex items-center gap-1">
            {["‹", "1", "2", "3", "…", "1248", "›"].map((p, i) => (
              <button key={i} className={cn("rounded-lg px-2.5 py-1", p === "1" ? "bg-gradient-violet text-white" : "hover:bg-accent/40")}>{p}</button>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
