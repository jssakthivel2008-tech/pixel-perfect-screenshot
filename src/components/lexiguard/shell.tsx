import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Library,
  ScanLine,
  Network,
  GitCompareArrows,
  Blocks,
  FlaskConical,
  FileText,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  Bell,
  CircleHelp,
  ArrowUpRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
const navigation = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Legal Corpus", path: "/corpus", icon: Library },
  { label: "Feature Analyzer", path: "/analyzer", icon: ScanLine },
  { label: "Multi-Agent Analysis", path: "/agents", icon: Network },
  { label: "Conflict Matrix", path: "/conflicts", icon: GitCompareArrows },
  { label: "Architecture Generator", path: "/architecture", icon: Blocks },
  { label: "Amendment Simulator", path: "/amendments", icon: FlaskConical },
  { label: "Reports", path: "/reports", icon: FileText },
] as const;
export function WorkspaceShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [notice, setNotice] = useState(false);
  const [help, setHelp] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const page = navigation.find((n) => n.path === pathname)?.label || "Workspace";
  return (
    <div className={`workspace ${collapsed ? "is-collapsed" : ""}`}>
      <aside className="workspace-sidebar">
        <Link to="/" className="flex h-[84px] items-center gap-3 px-6">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <ShieldCheck size={25} />
          </div>
          <span className="sidebar-detail text-xl font-extrabold">
            LexiGuard<span className="ml-1 text-primary">AI</span>
          </span>
        </Link>
        <div className="sidebar-detail mx-4 mb-7 flex items-center gap-3 rounded-md border border-border bg-background/40 p-3">
          <div className="grid size-8 place-items-center rounded bg-secondary text-xs font-bold">
            LG
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold">Legal engineering</p>
            <p className="mt-1 text-[10px] text-muted-foreground">Demo workspace</p>
          </div>
          <ChevronDown size={14} className="text-muted-foreground" />
        </div>
        <div className="sidebar-detail eyebrow mb-3 px-6">Workspace</div>
        <nav className="space-y-1 px-3">
          {navigation.map((n) => (
            <Button
              asChild
              variant="ghost"
              key={n.path}
              className={`nav-item ${pathname === n.path ? "active" : ""}`}
              title={n.label}
            >
              <Link to={n.path}>
                <n.icon size={18} />
                <span className="nav-label">{n.label}</span>
              </Link>
            </Button>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <div className="sidebar-detail rounded-md border border-primary/20 bg-primary/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-primary">
              <ShieldCheck size={15} />
              Evidence first. Always.
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Traceable sources. Transparent reasoning. Human oversight.
            </p>
            <Link to="/corpus" className="mt-3 flex items-center gap-2 text-[11px] text-primary">
              Explore the corpus <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="sidebar-detail mt-5 flex items-center gap-3 border-t border-border pt-5">
            <div className="grid size-8 place-items-center rounded-full bg-secondary text-xs">
              DE
            </div>
            <div>
              <p className="text-xs font-medium">Demo Engineer</p>
              <p className="mt-1 text-[10px] text-muted-foreground">Local workspace</p>
            </div>
          </div>
        </div>
      </aside>
      <div className="workspace-main">
        <header className="flex h-[72px] items-center justify-between gap-3 border-b border-border px-5 md:px-9">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
              title="Toggle navigation"
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <div className="flex items-center gap-2 text-xs">
              <span className="hidden text-muted-foreground sm:inline">Workspace</span>
              <span className="hidden text-muted-foreground sm:inline">/</span>
              <span>{page}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="pill blue hidden sm:inline-flex">
              <span className="size-1.5 rounded-full bg-primary" />
              Simulated AI
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              title="Notifications"
              onClick={() => setNotice(!notice)}
            >
              <Bell />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="About this workspace"
              title="About this workspace"
              onClick={() => setHelp(!help)}
            >
              <CircleHelp />
            </Button>
            <div className="grid size-8 place-items-center rounded-full border border-border bg-secondary text-[10px]">
              DE
            </div>
          </div>
        </header>
        {(notice || help) && (
          <div className="flex items-center justify-between gap-4 border-b border-border bg-accent px-6 py-4 text-xs">
            <p>
              {help
                ? "Local demonstration. Analysis is deterministic, not a live AI integration. Uploads and results stay in this browser session; refreshing clears changes."
                : "No new notifications. Your local demonstration workspace is ready."}
            </p>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Dismiss message"
              onClick={() => {
                setNotice(false);
                setHelp(false);
              }}
            >
              <X />
            </Button>
          </div>
        )}
        <main className="content-wrap">{children}</main>
        <footer className="mx-4 flex flex-wrap items-center justify-between gap-3 border-t border-border py-5 text-[10px] text-muted-foreground md:mx-9">
          <span className="flex items-center gap-2">
            <ShieldCheck size={13} /> Compliance-engineering drafts. Not formal legal counsel.
          </span>
          <span>
            Local demonstration <span className="mx-2">·</span> LexiGuard AI v1.0
          </span>
        </footer>
      </div>
    </div>
  );
}
