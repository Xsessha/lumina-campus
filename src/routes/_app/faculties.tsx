import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { Building2, ChevronRight, Plus, Users } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { GlassCard } from "@/components/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/faculties")({ component: FacultiesPage });

const TREE = [
  { f: "Engineering", color: "from-violet-500 to-indigo-500", departments: [
    { d: "Computer Science", groups: ["CS-201", "CS-202", "CS-203", "CS-204"] },
    { d: "Mechanical Eng.", groups: ["ME-101", "ME-102"] },
    { d: "Electrical Eng.", groups: ["EE-201", "EE-301"] },
  ]},
  { f: "Science", color: "from-pink-500 to-fuchsia-500", departments: [
    { d: "Physics", groups: ["PH-101", "PH-301"] },
    { d: "Biology", groups: ["BI-110", "BI-210"] },
  ]},
  { f: "Business", color: "from-cyan-500 to-blue-500", departments: [
    { d: "Economics", groups: ["EC-101", "EC-220"] },
    { d: "Finance", groups: ["FN-110"] },
  ]},
  { f: "Arts", color: "from-amber-500 to-orange-500", departments: [
    { d: "Architecture", groups: ["AR-110", "AR-310"] },
    { d: "Literature", groups: ["EN-340"] },
  ]},
];

function FacultiesPage() {
  const [open, setOpen] = React.useState<Record<string, boolean>>({ Engineering: true });
  return (
    <div>
      <PageHeader
        title="Faculties & Groups"
        subtitle="Hierarchical academic structure"
        actions={<Button className="rounded-xl bg-gradient-violet text-white glow-purple"><Plus className="h-4 w-4" /> New faculty</Button>}
      />

      <div className="grid gap-4 xl:grid-cols-2">
        {TREE.map((f) => {
          const isOpen = open[f.f];
          return (
            <GlassCard key={f.f} className="p-0">
              <button onClick={() => setOpen({ ...open, [f.f]: !isOpen })} className="flex w-full items-center gap-4 p-5 text-left">
                <div className={cn("grid h-12 w-12 place-content-center rounded-2xl bg-gradient-to-br text-white shadow-lg", f.color)}>
                  <Building2 className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">Faculty of {f.f}</div>
                  <div className="text-xs text-muted-foreground">{f.departments.length} departments · {f.departments.reduce((a, b) => a + b.groups.length, 0)} groups</div>
                </div>
                <ChevronRight className={cn("h-5 w-5 text-muted-foreground transition-transform", isOpen && "rotate-90")} />
              </button>
              {isOpen && (
                <div className="border-t border-border/40 p-5 pt-3">
                  <div className="space-y-3">
                    {f.departments.map((d) => (
                      <div key={d.d}>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium">{d.d}</div>
                          <Badge variant="secondary" className="rounded-full text-[10px]">{d.groups.length} groups</Badge>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {d.groups.map((g) => (
                            <div key={g} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-violet-soft px-3 py-1.5 text-xs">
                              <Users className="h-3 w-3 text-[color:var(--primary)]" /> {g}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
