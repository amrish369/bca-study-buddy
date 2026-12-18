import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, GraduationCap } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/useSession";


const nav = [
  { to: "/assignment-maker", label: "Assignment Maker" },
  { to: "/assignments", label: "Assignments" },
  { to: "/handwritten", label: "Handwritten PDF" },
  { to: "/premium", label: "Premium ₹49" },
  { to: "/papers", label: "Previous Papers" },
  { to: "/courses", label: "BCA Courses" },
  { to: "/quiz", label: "Mock Test" },
  { to: "/questions", label: "Guess Paper" },
  { to: "/analysis", label: "PYQ Analysis" },
  { to: "/updates", label: "Updates" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { session } = useSession();


  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[var(--shadow-glow)]">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-base font-extrabold tracking-tight">
            IGNOU <span className="text-gradient">Assignment Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "bg-secondary text-foreground" }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to={session ? "/dashboard" : "/auth"}>{session ? "My Dashboard" : "Student Login"}</Link>
          </Button>

          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
