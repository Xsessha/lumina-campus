import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download, FileSpreadsheet, FileBarChart2, Sparkles, ArrowUpRight } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";
import { PageHeader } from "@/components/app-shell";
import { GlassCard, Stat } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/reports")({ component: ReportsPage });

const REPORTS = [
  { t: "Semester academic performance", d: "Faculty-wide GPA, ranking & risk analysis", f: "PDF", pages: 42, date: "Oct 20" },
  { t: "Attendance compliance Q3", d: "Per-group attendance heatmap + alerts", f: "Excel", pages: 18, date: "Oct 18" },
  { t: "Scholarship distribution", d: "Yearly allocation by merit & financial need", f: "PDF", pages: 24, date: "Oct 14" },
  { t: "Faculty workload analysis", d: "Hours, course load and student ratings", f: "Excel", pages: 36, date: "Oct 10" },
];
const trend = Array.from({ length: 12 }, (_, i) => ({ m: ["J","F","M","A","M","J","J","A","S","O","N","D"][i], v: 40 + Math.sin(i / 1.5) * 20 + i * 3 }));
const bars = [
  { c: "Eng", v: 80 }, { c: "Sci", v: 65 }, { c: "Bus", v: 70 }, { c: "Arts", v: 55 }, { c: "Med", v: 75 }, { c: "Law", v: 50 },
];

function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Build, preview, export — PDF & Excel ready"
        actions={
          <>
            <Button variant="outline" className="rounded-xl"><Sparkles className="h-4 w-4" /> AI report</Button>
            <Button className="rounded-xl bg-gradient-violet text-white glow-purple">Report builder</Button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Reports generated" value="1,284" delta="+24" icon={FileBarChart2} accent="violet" />
        <Stat label="Scheduled" value="42" icon={FileText} accent="blue" />
        <Stat label="Auto exports" value="318" delta="+8%" icon={FileSpreadsheet} accent="pink" />
        <Stat label="Storage" value="84 GB" icon={Download} accent="cyan" />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Report generation trend</div>
            <Badge variant="secondary" className="rounded-full">12 months</Badge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: "rgba(20,20,40,0.9)", border: "1px solid rgba(168,85,247,0.4)", borderRadius: 12, color: "white" }} />
                <Line type="monotone" dataKey="v" stroke="#A855F7" strokeWidth={2.5} dot={{ fill: "#A855F7", r: 4 }} activeDot={{ r: 6, fill: "#fff" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Faculty utilization</div>
            <Badge variant="secondary" className="rounded-full">Fall 2026</Badge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bars}>
                <defs>
                  <linearGradient id="brg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C084FC" />
                    <stop offset="100%" stopColor="#4F46E5" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="c" tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }} />
                <Tooltip cursor={{ fill: "rgba(168,85,247,0.08)" }} contentStyle={{ background: "rgba(20,20,40,0.9)", border: "1px solid rgba(168,85,247,0.4)", borderRadius: 12, color: "white" }} />
                <Bar dataKey="v" fill="url(#brg)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="font-semibold">Recent reports</div>
          <a className="inline-flex items-center gap-1 text-xs text-[color:var(--primary)] hover:underline">View library <ArrowUpRight className="h-3 w-3" /></a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {REPORTS.map((r) => (
            <div key={r.t} className="group flex items-start gap-4 rounded-2xl border border-border/40 bg-background/30 p-4 transition hover:bg-accent/20 hover:ring-glow">
              <div className="grid h-14 w-12 place-content-center rounded-xl bg-gradient-violet text-white">
                {r.f === "PDF" ? <FileText className="h-6 w-6" /> : <FileSpreadsheet className="h-6 w-6" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">{r.t}</div>
                <div className="text-xs text-muted-foreground">{r.d}</div>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                  <Badge variant="secondary" className="rounded-full">{r.f}</Badge>
                  <span>{r.pages} pages</span>
                  <span>·</span>
                  <span>{r.date}</span>
                </div>
              </div>
              <Button size="icon" variant="ghost" className="opacity-0 transition group-hover:opacity-100">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
