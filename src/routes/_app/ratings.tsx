import { createFileRoute } from "@tanstack/react-router";
import { Trophy, Award, Crown, Sparkles, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard, Stat } from "@/components/glass-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/ratings")({ component: RatingsPage });

const LEADERS = [
  { n: "Maya Sato", g: 3.98, f: "Engineering", s: true },
  { n: "Liam O'Connor", g: 3.95, f: "Engineering", s: true },
  { n: "Aïcha Diop", g: 3.92, f: "Science", s: true },
  { n: "Noah Ferrari", g: 3.89, f: "Business", s: true },
  { n: "Sara Lindgren", g: 3.81, f: "Medicine", s: false },
  { n: "Hana Park", g: 3.74, f: "Arts", s: false },
  { n: "Diego Alvarez", g: 3.68, f: "Engineering", s: false },
  { n: "Kenji Watanabe", g: 3.55, f: "Science", s: false },
];

function RatingsPage() {
  const top3 = LEADERS.slice(0, 3);
  return (
    <div>
      <PageHeader title="Rating system" subtitle="Live leaderboard · Fall 2026" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Top GPA" value="3.98" icon={Crown} accent="violet" />
        <Stat label="Dean's list" value="184" delta="+12" icon={Award} accent="pink" />
        <Stat label="Scholarships" value="1,876" icon={Trophy} accent="cyan" />
        <Stat label="Avg GPA" value="3.42" delta="+0.08" icon={TrendingUp} accent="blue" />
      </div>

      <GlassCard className="mt-6">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Podium</div>
        <div className="mt-6 grid items-end gap-4 sm:grid-cols-3">
          {[1, 0, 2].map((idx, pos) => {
            const s = top3[idx];
            const height = ["h-32", "h-44", "h-24"][pos];
            const rank = idx + 1;
            return (
              <div key={s.n} className="text-center">
                <div className="mx-auto">
                  <div className="mx-auto grid h-20 w-20 place-content-center rounded-full bg-gradient-violet glow-purple ring-4 ring-card">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-transparent text-lg font-bold text-white">{s.n.split(" ").map(x => x[0]).join("")}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <div className="mt-3 font-semibold">{s.n}</div>
                <div className="text-xs text-muted-foreground">{s.f}</div>
                <div className={cn("mt-3 mx-auto w-full max-w-[180px] rounded-t-2xl border border-border/40 bg-gradient-violet-soft p-3", height)}>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">#{rank}</div>
                  <div className="text-2xl font-bold text-[color:var(--primary)]">{s.g}</div>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard className="mt-6 p-0">
        <div className="flex items-center justify-between p-5">
          <div className="font-semibold">Full leaderboard</div>
          <Badge variant="secondary" className="rounded-full">Updated 2m ago</Badge>
        </div>
        <div className="divide-y divide-border/30">
          {LEADERS.map((s, i) => (
            <div key={s.n} className="flex items-center gap-4 px-5 py-3 transition hover:bg-accent/20">
              <div className={cn("grid h-9 w-9 place-content-center rounded-xl text-sm font-bold", i < 3 ? "bg-gradient-violet text-white" : "bg-background/40")}>
                {i + 1}
              </div>
              <Avatar className="h-10 w-10 ring-2 ring-[color:var(--primary)]/30">
                <AvatarFallback className="bg-gradient-violet text-xs text-white">{s.n.split(" ").map(x => x[0]).join("")}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="font-medium">{s.n}</div>
                <div className="text-xs text-muted-foreground">{s.f}</div>
              </div>
              {s.s && <Badge className="rounded-full bg-gradient-violet"><Sparkles className="mr-1 h-3 w-3" /> Scholarship</Badge>}
              <div className="w-40">
                <div className="h-1.5 overflow-hidden rounded-full bg-background/60">
                  <div className="h-full rounded-full bg-gradient-violet" style={{ width: `${(s.g / 4) * 100}%` }} />
                </div>
              </div>
              <div className="w-14 text-right">
                <div className="text-base font-bold text-[color:var(--primary)]">{s.g}</div>
                <div className="text-[10px] text-muted-foreground">GPA</div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
