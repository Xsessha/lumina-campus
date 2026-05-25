import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck2, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard, Stat } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/attendance")({ component: AttendancePage });

const STUDENTS = ["Maya Sato", "Liam O'Connor", "Aïcha Diop", "Noah Ferrari", "Hana Park", "Diego Alvarez", "Sara Lindgren", "Kenji Watanabe"];
const days = Array.from({ length: 30 }, (_, i) => i + 1);
function heatLevel(s: number, d: number) {
  const x = (s * 7 + d * 3) % 11;
  if (x < 1) return 0; if (x < 3) return 1; if (x < 6) return 2; if (x < 9) return 3; return 4;
}
const heatColors = ["bg-background/40", "bg-[color:var(--primary)]/15", "bg-[color:var(--primary)]/35", "bg-[color:var(--primary)]/60", "bg-[color:var(--primary)] glow-purple"];

function AttendancePage() {
  return (
    <div>
      <PageHeader
        title="Attendance"
        subtitle="Real-time campus presence analytics"
        actions={<Button className="rounded-xl bg-gradient-violet text-white glow-purple">Mark attendance</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Present today" value="11,521" delta="+0.6%" icon={CheckCircle2} accent="violet" />
        <Stat label="Late" value="412" icon={AlertCircle} accent="pink" />
        <Stat label="Absent" value="547" icon={XCircle} accent="blue" />
        <Stat label="Avg attendance" value="92.4%" delta="+0.4%" icon={CalendarCheck2} accent="cyan" />
      </div>

      <GlassCard className="mt-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Attendance heatmap</div>
            <div className="mt-1 text-lg font-semibold">October 2026</div>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            Less {heatColors.map((c, i) => <span key={i} className={cn("h-3 w-3 rounded", c)} />)} More
          </div>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-xs">
            <tbody>
              {STUDENTS.map((s, si) => (
                <tr key={s} className="border-b border-border/20 last:border-0">
                  <td className="sticky left-0 bg-background/60 py-2 pr-3 font-medium backdrop-blur">{s}</td>
                  {days.map((d) => (
                    <td key={d} className="px-0.5 py-2">
                      <div className={cn("h-5 w-5 rounded transition hover:scale-125", heatColors[heatLevel(si, d)])} title={`Oct ${d}`} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <GlassCard className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="font-semibold">Today's lesson roster · CS-401 Advanced Algorithms</div>
          <div className="text-xs text-muted-foreground">Started 10:00 · Prof. K. Chen</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2">Student</th>
                <th className="px-4 py-2">Marked at</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {STUDENTS.slice(0, 6).map((n, i) => {
                const status = ["Present", "Present", "Late", "Present", "Absent", "Present"][i];
                const styles = {
                  Present: "bg-emerald-500/15 text-emerald-400",
                  Late: "bg-amber-500/15 text-amber-400",
                  Absent: "bg-rose-500/15 text-rose-400",
                }[status]!;
                return (
                  <tr key={n} className="border-b border-border/30">
                    <td className="px-4 py-3 font-medium">{n}</td>
                    <td className="px-4 py-3 text-muted-foreground">{["10:01", "10:00", "10:14", "10:02", "—", "10:00"][i]}</td>
                    <td className="px-4 py-3"><span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium", styles)}><span className="h-1.5 w-1.5 rounded-full bg-current" /> {status}</span></td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1">
                        {["Present", "Late", "Absent"].map((s) => (
                          <button key={s} className={cn("rounded-md px-2 py-1 text-[11px]", s === status ? "bg-gradient-violet text-white" : "text-muted-foreground hover:bg-accent/40")}>{s}</button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
