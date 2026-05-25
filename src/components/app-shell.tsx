import * as React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, Building2, Layers,
  CalendarCheck2, Trophy, Calendar, Bell, FileBarChart2, Settings, LogOut,
  Sparkles, Search, Sun, Moon, Menu, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toggleTheme, getTheme } from "@/lib/theme";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/students", label: "Students", icon: Users, badge: "1.2k" },
  { to: "/teachers", label: "Teachers", icon: GraduationCap },
  { to: "/courses", label: "Courses", icon: BookOpen },
  { to: "/faculties", label: "Faculties", icon: Building2 },
  { to: "/attendance", label: "Attendance", icon: CalendarCheck2 },
  { to: "/ratings", label: "Ratings", icon: Trophy },
  { to: "/schedule", label: "Schedule", icon: Calendar },
  { to: "/notifications", label: "Notifications", icon: Bell, badge: "8" },
  { to: "/reports", label: "Reports", icon: FileBarChart2 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="min-h-screen">
      <Sidebar mobileOpen={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-72">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="px-4 pb-12 pt-6 sm:px-6 lg:px-10">{children}</main>
      </div>
    </div>
  );
}

function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const { pathname } = useLocation();
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 transform border-r border-sidebar-border bg-sidebar/80 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center gap-3 px-6">
          <div className="grid h-10 w-10 place-content-center rounded-xl bg-gradient-violet glow-purple">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide">LUMINA</div>
            <div className="-mt-0.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              University ERP
            </div>
          </div>
        </div>

        <div className="px-4">
          <div className="rounded-2xl bg-gradient-violet-soft p-3 text-xs">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-[color:var(--primary)]" />
              Fall Semester 2026
            </div>
            <div className="mt-1 text-muted-foreground">Week 11 of 16 · 68% complete</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background/40">
              <div className="h-full w-[68%] rounded-full bg-gradient-violet" />
            </div>
          </div>
        </div>

        <nav className="scrollbar-thin mt-5 h-[calc(100vh-260px)] overflow-y-auto px-3">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={cn(
                  "group relative my-0.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground ring-glow"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/40",
                )}
              >
                {active && (
                  <span className="absolute -left-1 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-gradient-violet shadow-[0_0_18px_2px_color-mix(in_oklch,var(--primary)_60%,transparent)]" />
                )}
                <Icon className={cn("h-4.5 w-4.5 transition-transform", active && "text-[color:var(--primary)] drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_70%,transparent)]")} />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="rounded-full bg-background/60 text-[10px]">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="absolute inset-x-3 bottom-3">
          <div className="glass flex items-center gap-3 rounded-2xl p-3">
            <Avatar className="h-10 w-10 ring-2 ring-[color:var(--primary)]/40">
              <AvatarFallback className="bg-gradient-violet text-white">AB</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">Dr. Adelina Brooks</div>
              <div className="truncate text-[11px] text-muted-foreground">Dean · Engineering</div>
            </div>
            <Link to="/" className="rounded-lg p-2 text-muted-foreground hover:bg-accent">
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { pathname } = useLocation();
  const [theme, setTheme] = React.useState<"dark" | "light">("dark");
  React.useEffect(() => setTheme(getTheme()), []);
  const crumb = pathname.split("/").filter(Boolean);
  return (
    <header className="sticky top-0 z-30 -mx-4 mb-2 px-4 pt-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
      <div className="glass-strong flex h-14 items-center gap-3 rounded-2xl px-3 sm:px-4">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenu}>
          <Menu className="h-5 w-5" />
        </Button>
        <nav className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
          <span className="font-medium text-foreground/80">Lumina</span>
          {crumb.map((c, i) => (
            <React.Fragment key={i}>
              <ChevronRight className="h-3 w-3" />
              <span className={cn(i === crumb.length - 1 && "capitalize text-foreground")}>{c}</span>
            </React.Fragment>
          ))}
        </nav>
        <div className="ml-auto flex flex-1 items-center gap-2 sm:max-w-md sm:flex-none">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students, courses, faculty…"
              className="h-9 rounded-xl border-transparent bg-background/60 pl-9 text-sm focus-visible:ring-[color:var(--primary)]/60"
            />
            <kbd className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-md border bg-background/80 px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">
              ⌘K
            </kbd>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => { toggleTheme(); setTheme(getTheme()); }}
          className="rounded-xl"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <Button variant="ghost" size="icon" className="relative rounded-xl">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 inline-flex h-2 w-2 rounded-full bg-[color:var(--primary)] shadow-[0_0_10px_2px_color-mix(in_oklch,var(--primary)_70%,transparent)]" />
        </Button>
        <Avatar className="h-8 w-8 ring-2 ring-[color:var(--primary)]/40">
          <AvatarFallback className="bg-gradient-violet text-xs text-white">AB</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="text-gradient">{title}</span>
        </h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
