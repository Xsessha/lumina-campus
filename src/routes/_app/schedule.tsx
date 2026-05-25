import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/schedule")({ component: SchedulePage });

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HOURS = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"];
type Lesson = { day: number; hour: number; span: number; title: string; room: string; teacher: string; tone: string };
const LESSONS: Lesson[] = [
  { day: 0, hour: 1, span: 1, title: "Algorithms", room: "B-310", teacher: "K. Chen", tone: "from-violet-500/40 to-indigo-500/20" },
  { day: 0, hour: 3, span: 1, title: "Quantum II", room: "A-204", teacher: "R. Hassan", tone: "from-fuchsia-500/40 to-purple-500/20" },
  { day: 1, hour: 0, span: 1, title: "Macroecon", room: "C-117", teacher: "L. Stein", tone: "from-cyan-500/40 to-blue-500/20" },
  { day: 1, hour: 2, span: 2, title: "Design Studio", room: "Lab-12", teacher: "M. Park", tone: "from-rose-500/40 to-pink-500/20" },
  { day: 2, hour: 1, span: 1, title: "Linear Algebra", room: "B-201", teacher: "M. Yusupova", tone: "from-emerald-500/40 to-teal-500/20" },
  { day: 2, hour: 4, span: 1, title: "Tech Writing", room: "E-220", teacher: "L. Hartwell", tone: "from-amber-500/40 to-orange-500/20" },
  { day: 3, hour: 1, span: 2, title: "Distributed Systems", room: "B-310", teacher: "K. Chen", tone: "from-violet-500/40 to-indigo-500/20" },
  { day: 4, hour: 0, span: 1, title: "Constitutional Law", room: "L-09", teacher: "A. Khan", tone: "from-amber-500/40 to-orange-500/20" },
  { day: 4, hour: 3, span: 1, title: "Modern Literature", room: "E-220", teacher: "T. Hartwell", tone: "from-emerald-500/40 to-teal-500/20" },
];

function SchedulePage() {
  const [week, setWeek] = React.useState(11);
  return (
    <div>
      <PageHeader
        title="Schedule"
        subtitle="Interactive academic calendar"
        actions={<Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Plus className="h-4 w-4" /> New lesson</Button>}
      />
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setWeek(w => Math.max(1, w - 1))}><ChevronLeft className="h-4 w-4" /></Button>
            <div className="text-lg font-semibold">Week {week} · Oct 19 – 23, 2026</div>
            <Button variant="ghost" size="icon" onClick={() => setWeek(w => w + 1)}><ChevronRight className="h-4 w-4" /></Button>
          </div>
          <div className="flex gap-1.5">
            {["Day", "Week", "Month"].map((v, i) => (
              <button key={v} className={cn("rounded-lg px-3 py-1 text-xs", i === 1 ? "bg-gradient-violet text-white" : "text-muted-foreground hover:bg-accent/40")}>{v}</button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-[80px_repeat(5,1fr)] gap-2">
              <div />
              {DAYS.map((d) => (
                <div key={d} className="rounded-xl bg-background/40 py-2 text-center text-xs font-semibold">
                  {d} <span className="ml-1 text-muted-foreground">{19 + DAYS.indexOf(d)}</span>
                </div>
              ))}

              {HOURS.map((h, hi) => (
                <React.Fragment key={h}>
                  <div className="py-3 text-right text-[11px] text-muted-foreground">{h}</div>
                  {DAYS.map((_, di) => {
                    const lesson = LESSONS.find(l => l.day === di && l.hour === hi);
                    return (
                      <div key={`${di}-${hi}`} className="relative min-h-[64px] rounded-xl border border-dashed border-border/30">
                        {lesson && (
                          <div
                            className={cn("absolute inset-0.5 cursor-grab rounded-xl bg-gradient-to-br p-2.5 text-xs transition hover:translate-y-[-2px] hover:ring-glow", lesson.tone)}
                            style={{ height: `calc(${lesson.span * 100}% + ${(lesson.span - 1) * 0.5}rem)` }}
                          >
                            <div className="font-semibold">{lesson.title}</div>
                            <div className="mt-1 flex items-center gap-1 text-muted-foreground">
                              <MapPin className="h-3 w-3" /> {lesson.room}
                            </div>
                            <div className="mt-1 inline-flex items-center gap-1 text-[10px]">
                              <Clock className="h-3 w-3" /> {lesson.teacher}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
