import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  BookOpen,
  ListChecks,
  GitCompareArrows,
  ShieldCheck,
  Network,
  Globe2,
  FileText,
  Check,
  Circle,
  Clock3,
  ScanLine,
  FlaskConical,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "./store";
import { analyze, evaluateAmendment, specifications } from "@/lib/legal-engine";
export function Dashboard() {
  const { product, clauses, hasRun, amendment } = useWorkspace();
  const result = analyze(product, clauses);
  const sim = amendment ? evaluateAmendment(amendment, result.clauses) : null;
  const topics = specifications.filter((s) =>
    s.ids.some((id) => result.clauses.some((c) => c.id === id)),
  ).length;
  const metrics = [
    {
      label: "Regulations in corpus",
      value: new Set(clauses.filter((c) => c.verified).map((c) => c.law)).size,
      icon: BookOpen,
      caption: "GDPR · DPDP Act · DORA",
      color: "text-primary",
    },
    {
      label: "Mapped obligations",
      value: result.clauses.length,
      icon: ListChecks,
      caption: "Potentially applicable excerpts",
      color: "text-success",
    },
    {
      label: "Statutory conflicts",
      value: "0",
      icon: GitCompareArrows,
      caption: "No evidenced incompatibilities",
      color: "text-warning",
    },
    {
      label: "Validation status",
      value: "In review",
      icon: ShieldCheck,
      caption: "Human review required",
      color: "text-info",
    },
  ];
  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            WORKSPACE OVERVIEW
          </div>
          <h1 className="text-[28px] font-bold">Compliance overview</h1>
          <p className="mt-2 text-xs text-muted-foreground">
            From regulatory complexity to evidence-backed engineering.
          </p>
        </div>
        <Button asChild>
          <Link to="/analyzer">
            <Plus />
            New analysis
          </Link>
        </Button>
      </div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-md border border-primary/20 bg-primary/5 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="text-primary">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold">Your legal engineering workspace is ready</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              3 demonstration regulations. 5 specialized agents. Every claim linked to evidence.
            </p>
          </div>
        </div>
        <Link to="/corpus" className="flex items-center gap-2 text-xs text-primary">
          View legal corpus <ArrowRight size={14} />
        </Link>
      </div>
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <div className="panel p-5" key={m.label}>
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-muted-foreground">{m.label}</p>
              <div className={`metric-icon ${m.color}`}>
                <m.icon size={18} />
              </div>
            </div>
            <p className="mt-3 text-[30px] font-bold">{m.value}</p>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className={`size-1 rounded-full bg-current ${m.color}`} />
              {m.caption}
            </div>
          </div>
        ))}
      </div>
      <div className="mb-7 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2 className="text-sm font-semibold">Multi-agent pipeline</h2>
              <p className="mt-1.5 text-[11px] text-muted-foreground">
                Five perspectives. One traceable compliance draft.
              </p>
            </div>
            <span className="pill blue">Simulation</span>
          </div>
          <div className="px-5 py-6">
            <div className="flex items-center justify-between gap-1">
              {[
                { n: "Research", i: BookOpen },
                { n: "Mapping", i: Network },
                { n: "Conflicts", i: GitCompareArrows },
                { n: "Engineering", i: ScanLine },
                { n: "Validation", i: ShieldCheck },
              ].map((a, i) => (
                <div key={a.n} className="relative flex min-w-0 flex-1 flex-col items-center">
                  <div
                    className={`z-10 grid size-10 place-items-center rounded-lg border ${i < 3 ? "border-primary/30 bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground"}`}
                  >
                    <a.i size={18} />
                  </div>
                  {i < 4 && (
                    <div className="absolute left-[65%] right-[-35%] top-5 border-t border-dashed border-border" />
                  )}
                  <p className="mt-3 text-[9px] font-medium sm:text-[10px]">{a.n}</p>
                  <p className="mt-1 text-[9px] text-muted-foreground">
                    Agent {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <Circle size={7} className="fill-success text-success" />
                {hasRun ? "Latest simulation completed" : "Sample analysis loaded"}
              </span>
              <Link to="/agents" className="flex items-center gap-2 text-[11px] text-primary">
                Open pipeline <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2 className="text-sm font-semibold">Engineering coverage</h2>
            <span className="pill warning">Draft</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-7 p-5">
            <div className="coverage-ring">
              <div>
                <div className="text-2xl font-bold">
                  {topics}
                  <span className="text-base text-muted-foreground">/7</span>
                </div>
                <p className="mt-1 text-[9px] text-muted-foreground">Control topics</p>
              </div>
            </div>
            <div className="space-y-3 text-[10px]">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-sm bg-success" />
                {topics} evidence-linked topics
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-sm bg-warning" />
                {7 - topics} unverified topics
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-sm bg-muted-foreground" />0 certified controls
              </div>
              <p className="max-w-36 leading-relaxed text-muted-foreground">
                Evidence coverage is not a compliance score.
              </p>
            </div>
          </div>
        </section>
      </div>
      <div className="mb-7 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="panel">
          <div className="panel-heading">
            <h2 className="text-sm font-semibold">Recent analyses</h2>
            <Link
              to="/reports"
              className="flex items-center gap-1 text-[11px] text-muted-foreground"
            >
              View report <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-xs">
              <thead className="border-b border-border text-[9px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Product / feature</th>
                  <th className="px-3 py-3 font-medium">Jurisdictions</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-5 py-5">
                    <Link to="/analyzer" className="flex items-center gap-3">
                      <div className="grid size-8 shrink-0 place-items-center rounded-md border border-border text-primary">
                        <FileText size={15} />
                      </div>
                      <div>
                        <p className="max-w-56 text-[11px] font-semibold">{product.name}</p>
                        <p className="mt-1 text-[9px] text-muted-foreground">
                          {hasRun ? "Local analysis" : "Demonstration analysis"}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-3 py-5">
                    <span className="pill">{product.jurisdictions.join(" + ")}</span>
                  </td>
                  <td className="px-3 py-5">
                    <span className="pill warning">In review</span>
                  </td>
                  <td className="px-3 py-5">
                    <Link to="/architecture" aria-label="View analysis">
                      <ArrowUpRight size={15} />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-2 border-t border-border px-5 py-4 text-[10px] text-muted-foreground">
            <Clock3 size={12} />
            {sim?.incompatible
              ? "A simulated amendment needs review. Real safeguards are unchanged."
              : "Run a new analysis to evaluate your product against the sample corpus."}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2 className="text-sm font-semibold">Workspace activity</h2>
            <Clock3 size={15} className="text-muted-foreground" />
          </div>
          <div className="space-y-6 px-6 py-5">
            {[
              {
                title: hasRun ? "Analysis completed" : "Demonstration corpus loaded",
                sub: hasRun
                  ? `${result.clauses.length} excerpts mapped to your product`
                  : "GDPR, DPDP Act 2023, and DORA",
                time: hasRun ? "This session" : "Sample workspace",
              },
              {
                title: amendment ? "Simulated amendment applied" : "Source evidence retrieved",
                sub: amendment
                  ? "Counterfactual changes only"
                  : "Statutory excerpts linked to reproductions",
                time: amendment ? "This session" : "Verification of current applicability pending",
              },
              {
                title: "Human validation pending",
                sub: "Drafts are not a legal certification",
                time: "Review required",
              },
            ].map((a) => (
              <div key={a.title} className="activity-line">
                <p className="text-[11px] font-medium">{a.title}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">{a.sub}</p>
                <p className="mt-2 text-[9px] text-muted-foreground">{a.time}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="mb-7">
        <div className="mb-4 flex items-center gap-2">
          <Globe2 size={16} className="text-muted-foreground" />
          <h2 className="text-sm font-semibold">Regulatory landscape</h2>
          <span className="ml-auto text-[10px] text-muted-foreground">Demonstration corpus</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              name: "GDPR",
              full: "General Data Protection Regulation",
              region: "European Union",
              tag: "EU",
              color: "text-primary",
              count: 3,
            },
            {
              name: "DPDP Act 2023",
              full: "Digital Personal Data Protection Act",
              region: "India",
              tag: "IN",
              color: "text-warning",
              count: 1,
            },
            {
              name: "DORA",
              full: "Digital Operational Resilience Act",
              region: "European Union",
              tag: "EU",
              color: "text-info",
              count: 1,
            },
          ].map((l) => (
            <Link
              to="/corpus"
              key={l.name}
              className="panel block p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`grid size-9 place-items-center rounded-md bg-secondary text-xs font-bold ${l.color}`}
                >
                  {l.tag}
                </div>
                <h3 className="flex-1 text-sm font-semibold">{l.name}</h3>
                <ArrowUpRight size={15} className="text-muted-foreground" />
              </div>
              <p className="mt-4 text-[10px] text-muted-foreground">{l.full}</p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[10px] text-muted-foreground">
                  {l.region} · {l.count} excerpts
                </span>
                <span className="flex items-center gap-1 text-[9px] text-success">
                  <Check size={11} />
                  Text retrieved
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <span className="mr-auto text-xs font-medium">Keep your next step moving</span>
        <Button asChild variant="outline" size="sm">
          <Link to="/amendments">
            <FlaskConical />
            Simulate an amendment
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/reports">
            <Download />
            Export report
          </Link>
        </Button>
      </section>
    </>
  );
}
