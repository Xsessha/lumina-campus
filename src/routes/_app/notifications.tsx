import { createFileRoute } from "@tanstack/react-router";
import { Bell, BookOpen, AlertTriangle, CheckCircle2, Users, Calendar, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/notifications")({ component: NotificationsPage });

const NOTES = [
  { i: AlertTriangle, t: "Senate meeting requires approval", d: "Agenda 26-Q4 awaits your sign-off before Friday.", c: "Urgent", time: "5m", k: "urgent", unread: true },
  { i: Users, t: "5 new applications received", d: "Graduate program · Computer Science cohort.", c: "Admissions", time: "22m", k: "info", unread: true },
  { i: CheckCircle2, t: "Q3 books reconciled", d: "Faculty of Engineering finance closed.", c: "Finance", time: "1h", k: "success", unread: false },
  { i: BookOpen, t: "Grades published", d: "Prof. Chen released CS-401 midterm grades.", c: "Academics", time: "3h", k: "info", unread: false },
  { i: Calendar, t: "Schedule conflict resolved", d: "Room B-203 → B-310 for Quantum II.", c: "Schedule", time: "5h", k: "success", unread: false },
  { i: Sparkles, t: "AI insight ready", d: "Attendance forecast improved 1.4% next week.", c: "Lumina AI", time: "1d", k: "info", unread: false },
];

const TONE: Record<string, string> = {
  urgent: "from-rose-500 to-pink-500",
  success: "from-emerald-500 to-teal-500",
  info: "from-violet-500 to-indigo-500",
};

function NotificationsPage() {
  return (
    <div>
      <PageHeader
        title="Notification center"
        subtitle="Real-time alerts via SignalR"
        actions={<Button variant="outline" className="rounded-xl">Mark all read</Button>}
      />
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <GlassCard className="p-0">
          <div className="flex gap-2 border-b border-border/40 p-3">
            {["All", "Unread", "Urgent", "Academics", "Finance"].map((t, i) => (
              <button key={t} className={cn("rounded-full px-3 py-1.5 text-xs", i === 0 ? "bg-gradient-violet text-white" : "text-muted-foreground hover:bg-accent/40")}>{t}</button>
            ))}
          </div>
          <div className="divide-y divide-border/30">
            {NOTES.map((n) => (
              <div key={n.t} className={cn("flex items-start gap-4 p-4 transition hover:bg-accent/20", n.unread && "bg-gradient-violet-soft")}>
                <div className={cn("grid h-11 w-11 place-content-center rounded-xl bg-gradient-to-br text-white shadow-lg", TONE[n.k])}>
                  <n.i className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-medium">{n.t}</div>
                    {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)] shadow-[0_0_10px_2px_color-mix(in_oklch,var(--primary)_60%,transparent)]" />}
                  </div>
                  <div className="mt-0.5 text-sm text-muted-foreground">{n.d}</div>
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <Badge variant="secondary" className="rounded-full">{n.c}</Badge>
                    <span className="text-muted-foreground">{n.time} ago</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Live feed</div>
          <div className="mt-3 inline-flex items-center gap-2 text-xs">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            SignalR connected · 12,480 listeners
          </div>
          <div className="mt-4 space-y-3 text-sm">
            {[
              { t: "Maya Sato submitted assignment", time: "now" },
              { t: "Prof. Chen joined Room B-310", time: "12s" },
              { t: "New comment on CS-415 thread", time: "1m" },
              { t: "Attendance marked in PH-302", time: "3m" },
            ].map((x) => (
              <div key={x.t} className="flex items-center gap-3 rounded-xl bg-background/30 p-3">
                <Bell className="h-4 w-4 text-[color:var(--primary)]" />
                <div className="min-w-0 flex-1 truncate">{x.t}</div>
                <div className="text-[11px] text-muted-foreground">{x.time}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
