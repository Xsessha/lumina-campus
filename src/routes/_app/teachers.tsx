import { createFileRoute } from "@tanstack/react-router";
import { Plus, Mail, GraduationCap, Star, MapPin, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard, Stat } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/_app/teachers")({ component: TeachersPage });

const TEACHERS = [
  { n: "Prof. Kenji Chen", d: "Computer Science", c: 6, r: 4.9, l: "Building B · 412", h: "from-violet-500 to-indigo-500" },
  { n: "Dr. Reema Hassan", d: "Physics", c: 4, r: 4.8, l: "Building A · 204", h: "from-pink-500 to-fuchsia-500" },
  { n: "Prof. Lina Stein", d: "Economics", c: 5, r: 4.7, l: "Building C · 117", h: "from-cyan-500 to-blue-500" },
  { n: "Dr. Mateo Silva", d: "Architecture", c: 3, r: 4.9, l: "Studio · 12", h: "from-emerald-500 to-teal-500" },
  { n: "Prof. Aaliyah Khan", d: "Law", c: 4, r: 4.6, l: "Building L · 09", h: "from-rose-500 to-pink-500" },
  { n: "Dr. Tobias Hartwell", d: "Literature", c: 5, r: 4.8, l: "Building E · 220", h: "from-amber-500 to-orange-500" },
];

function TeachersPage() {
  return (
    <div>
      <PageHeader
        title="Teachers"
        subtitle="864 faculty members across 12 departments"
        actions={<Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Plus className="h-4 w-4" /> Add teacher</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total faculty" value="864" delta="+12" icon={GraduationCap} accent="violet" />
        <Stat label="Tenured" value="412" icon={GraduationCap} accent="blue" />
        <Stat label="Avg rating" value="4.78" delta="+0.04" icon={Star} accent="pink" />
        <Stat label="Active courses" value="312" icon={BookOpen} accent="cyan" />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TEACHERS.map((t) => (
          <GlassCard key={t.n} glow>
            <div className="flex items-start gap-4">
              <Avatar className={`h-14 w-14 ring-2 ring-[color:var(--primary)]/40 bg-gradient-to-br ${t.h}`}>
                <AvatarFallback className="bg-transparent text-white">{t.n.split(" ").slice(-2).map(x => x[0]).join("")}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="truncate font-semibold">{t.n}</div>
                </div>
                <div className="text-xs text-muted-foreground">{t.d}</div>
                <div className="mt-1 inline-flex items-center gap-1 text-xs">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {t.r}
                  <span className="mx-1 text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{t.c} courses</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {t.l}</span>
              <Badge variant="secondary" className="rounded-full">Tenured</Badge>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 rounded-xl"><Mail className="h-3.5 w-3.5" /> Message</Button>
              <Button size="sm" className="flex-1 rounded-xl bg-gradient-violet text-white">View profile</Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
