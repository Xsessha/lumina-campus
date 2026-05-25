import { createFileRoute } from "@tanstack/react-router";
import { Plus, BookOpen, Clock, Users, Layers, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/courses")({ component: CoursesPage });

const COURSES = [
  { c: "Advanced Algorithms", code: "CS-401", t: "Prof. K. Chen", cr: 6, en: 142, cat: "Computer Science", g: "from-violet-600/40 via-indigo-600/20 to-transparent" },
  { c: "Quantum Physics II", code: "PH-302", t: "Dr. R. Hassan", cr: 5, en: 96, cat: "Physics", g: "from-fuchsia-600/40 via-purple-600/20 to-transparent" },
  { c: "Macroeconomic Theory", code: "EC-220", t: "Prof. L. Stein", cr: 4, en: 188, cat: "Economics", g: "from-cyan-600/40 via-blue-600/20 to-transparent" },
  { c: "Digital Design Studio", code: "AR-310", t: "M. Park", cr: 6, en: 64, cat: "Architecture", g: "from-rose-600/40 via-pink-600/20 to-transparent" },
  { c: "Constitutional Law", code: "LW-201", t: "Prof. A. Khan", cr: 5, en: 112, cat: "Law", g: "from-amber-600/40 via-orange-600/20 to-transparent" },
  { c: "Modern Literature", code: "EN-340", t: "Dr. T. Hartwell", cr: 3, en: 78, cat: "Literature", g: "from-emerald-600/40 via-teal-600/20 to-transparent" },
];

function CoursesPage() {
  return (
    <div>
      <PageHeader
        title="Courses"
        subtitle="312 courses · 12 categories · Fall 2026"
        actions={
          <>
            <Button variant="outline" className="rounded-xl">Course builder</Button>
            <Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Plus className="h-4 w-4" /> New course</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {COURSES.map((c) => (
          <GlassCard key={c.code} className="p-0">
            <div className={`relative h-32 overflow-hidden rounded-t-2xl bg-gradient-to-br ${c.g}`}>
              <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:18px_18px] opacity-30" />
              <div className="absolute right-4 top-4">
                <Badge className="rounded-full bg-background/60 text-foreground backdrop-blur">{c.cat}</Badge>
              </div>
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-xl bg-background/40 px-2.5 py-1 text-xs backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[color:var(--primary)]" /> {c.code}
              </div>
            </div>
            <div className="p-5">
              <div className="text-lg font-semibold">{c.c}</div>
              <div className="text-xs text-muted-foreground">Lead · {c.t}</div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <Pill icon={Layers} label="Credits" value={c.cr.toString()} />
                <Pill icon={Users} label="Enrolled" value={c.en.toString()} />
                <Pill icon={Clock} label="Weeks" value="14" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-7 w-7 rounded-full border-2 border-card bg-gradient-violet" />
                  ))}
                  <div className="grid h-7 w-7 place-content-center rounded-full border-2 border-card bg-background/60 text-[10px]">+{c.en - 3}</div>
                </div>
                <Button size="sm" className="rounded-xl bg-gradient-violet text-white">Open</Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function Pill({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-background/40 p-2">
      <Icon className="mx-auto h-3.5 w-3.5 text-[color:var(--primary)]" />
      <div className="mt-1 text-sm font-bold">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}

