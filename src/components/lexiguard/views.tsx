import { useState, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Upload,
  Search,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Network,
  GitCompareArrows,
  Blocks,
  ShieldCheck,
  Play,
  Download,
  FileText,
  FlaskConical,
  RotateCcw,
  LockKeyhole,
  Globe2,
  Database,
  KeyRound,
  ScrollText,
  Trash2,
  Bell,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "./store";
import {
  analyze,
  evaluateAmendment,
  specifications,
  reportText,
  type Clause,
  type Amendment,
} from "@/lib/legal-engine";
export function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <p className="eyebrow mb-2">Legal engineering</p>
        <h1 className="text-[28px] font-bold">{title}</h1>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}
function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-md border border-warning/20 bg-warning/5 p-4 text-xs leading-relaxed text-muted-foreground">
      <AlertTriangle size={17} className="shrink-0 text-warning" />
      <div>{children}</div>
    </div>
  );
}
function Evidence({ clause }: { clause: Clause }) {
  return (
    <div className="border-t border-border pt-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="pill blue">
          {clause.law} · {clause.section}
        </span>
        <span className={`pill ${clause.verified ? "success" : "warning"}`}>
          {clause.verified ? "Retrieved text" : "UNVERIFIED"}
        </span>
      </div>
      <blockquote className="border-l-2 border-primary/50 pl-4 text-xs leading-7 text-foreground">
        “{clause.quote}”
      </blockquote>
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">{clause.note}</p>
      <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-primary">
        {clause.source && (
          <a
            href={clause.source}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1"
          >
            Retrieved source <ExternalLink size={12} />
          </a>
        )}
        {clause.official && (
          <a
            href={clause.official}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1"
          >
            Official legislation <ExternalLink size={12} />
          </a>
        )}
      </div>
    </div>
  );
}
export function CorpusView() {
  const { clauses, setClauses } = useWorkspace();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All regulations");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const upload = useRef<HTMLInputElement>(null);
  async function readFile(file: File) {
    setBusy(true);
    setUploadStatus("Extracting document text…");
    try {
      if (file.size > 10 * 1024 * 1024)
        throw new Error("Please choose a document smaller than 10 MB.");
      let text = "";
      if (file.name.toLowerCase().endsWith(".txt")) text = await file.text();
      else if (file.name.toLowerCase().endsWith(".pdf")) {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).href;
        const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item) => ("str" in item ? item.str : "")).join(" ") + "\n";
        }
      } else throw new Error("Choose a PDF or TXT document.");
      if (!text.trim())
        throw new Error(
          "No text was found. Scanned PDFs need OCR, which is not available in this local demo.",
        );
      setClauses((previous) => [
        ...previous,
        {
          id: `upload-${Date.now()}`,
          law: file.name,
          section: "Uploaded document — no verified statutory section",
          jurisdiction: "EU",
          title: file.name,
          quote: text,
          source: "",
          official: "",
          verified: false,
          topic: "Uploaded evidence",
          note: "User-provided document. Jurisdiction, legal authority, authenticity, and current applicability are UNVERIFIED. Not used to generate legal claims.",
        },
      ]);
      setUploadStatus(`${file.name} added as UNVERIFIED. Changes last for this session.`);
    } catch (error) {
      setUploadStatus(error instanceof Error ? error.message : "Unable to read the document.");
    } finally {
      setBusy(false);
      if (upload.current) upload.current.value = "";
    }
  }
  const rows = clauses.filter(
    (c) =>
      (filter === "All regulations" || filter === c.law) &&
      `${c.law} ${c.section} ${c.title} ${c.quote}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeading
        title="Legal corpus"
        description="Exact source excerpts, visible provenance, and transparent verification status."
        action={
          <Button disabled={busy} onClick={() => upload.current?.click()}>
            <Upload />
            {busy ? "Reading…" : "Upload document"}
          </Button>
        }
      />
      <input
        ref={upload}
        className="hidden"
        type="file"
        accept=".pdf,.txt"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void readFile(file);
        }}
      />
      <Notice>
        This corpus contains selected excerpts, not full legislation. “Retrieved text” verifies a
        reproduction match, not current legal applicability. Official consolidation, commencement,
        sector scope, and implementing rules require review.
      </Notice>
      {uploadStatus && (
        <p role="status" className="mb-5 text-xs text-primary">
          {uploadStatus}
        </p>
      )}
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative min-w-48 flex-1">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={16} />
          <input
            aria-label="Search legal corpus"
            className="field pl-10"
            placeholder="Search regulations, sections, or obligations…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          aria-label="Filter regulation"
          className="field w-auto"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {["All regulations", ...new Set(clauses.map((c) => c.law))].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className="space-y-3">
        {rows.map((c) => (
          <article key={c.id} className="panel p-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="metric-icon">
                <BookOpen size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold break-words">{c.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {c.law} · {c.section} · {c.verified ? c.jurisdiction : "Jurisdiction unverified"}
                </p>
              </div>
              <span className={`pill ${c.verified ? "success" : "warning"}`}>
                {c.verified ? "Retrieved text" : "UNVERIFIED"}
              </span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`View ${c.section}`}
                onClick={() => setExpanded(expanded === c.id ? null : c.id)}
              >
                <ChevronDown className={expanded === c.id ? "rotate-180" : ""} />
              </Button>
            </div>
            {expanded === c.id && (
              <div className="mt-4">
                <Evidence clause={c} />
              </div>
            )}
          </article>
        ))}
        {!rows.length && (
          <div className="py-12 text-center text-sm text-muted-foreground">
            No matching excerpts.
          </div>
        )}
      </div>
      <p className="mt-5 text-[11px] text-muted-foreground">
        {rows.length} excerpts · PDF and TXT uploads · 10 MB maximum · Local session only
      </p>
    </>
  );
}
export function AnalyzerView() {
  const { product, setProduct } = useWorkspace();
  const [draft, setDraft] = useState(product);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  function save() {
    if (!draft.name.trim() || !draft.description.trim() || !draft.jurisdictions.length) {
      setError("Add a product name, description, and at least one jurisdiction.");
      return;
    }
    setProduct(draft);
    setSaved(true);
    setError("");
  }
  return (
    <>
      <PageHeading
        title="Feature analyzer"
        description="Define your product and operating context before mapping relevant regulatory evidence."
      />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="panel p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="metric-icon">
              <FileText size={18} />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Product context</h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                The starting point for your engineering draft
              </p>
            </div>
          </div>
          <div className="space-y-5">
            <label className="block text-xs">
              Product / feature name
              <input
                className="field mt-2"
                value={draft.name}
                onChange={(e) => {
                  setSaved(false);
                  setDraft({ ...draft, name: e.target.value });
                }}
              />
            </label>
            <label className="block text-xs">
              Product description
              <textarea
                className="field mt-2 min-h-40 resize-y"
                value={draft.description}
                onChange={(e) => {
                  setSaved(false);
                  setDraft({ ...draft, description: e.target.value });
                }}
              />
            </label>
            <label className="block text-xs">
              Industry
              <select
                className="field mt-2"
                value={draft.industry}
                onChange={(e) => {
                  setSaved(false);
                  setDraft({ ...draft, industry: e.target.value });
                }}
              >
                {[
                  "Financial services",
                  "Healthcare",
                  "E-commerce",
                  "Software & technology",
                  "Other",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="mb-3 text-xs">Operating jurisdictions</legend>
              <div className="flex flex-wrap gap-5">
                {["EU", "India"].map((j) => (
                  <label key={j} className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={draft.jurisdictions.includes(j)}
                      onChange={(e) => {
                        setSaved(false);
                        setDraft({
                          ...draft,
                          jurisdictions: e.target.checked
                            ? [...draft.jurisdictions, j]
                            : draft.jurisdictions.filter((v) => v !== j),
                        });
                      }}
                    />
                    {j === "EU" ? "European Union" : j}
                  </label>
                ))}
              </div>
            </fieldset>
            {error && (
              <p role="alert" className="text-xs text-warning">
                {error}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <Button onClick={save}>
                <CheckCircle2 />
                Save product context
              </Button>
              {saved && (
                <Button asChild variant="outline">
                  <Link to="/agents">
                    Run analysis <ArrowRight />
                  </Link>
                </Button>
              )}
            </div>
            {saved && (
              <p role="status" className="text-xs text-success">
                Product context saved for this session.
              </p>
            )}
          </div>
        </section>
        <aside>
          <Notice>
            Simulated analysis uses selected jurisdictions and industry to map excerpts. Free-text
            descriptions are included in your report but are not interpreted by a live AI model.
          </Notice>
          <div className="space-y-5 px-2 py-3">
            <p className="eyebrow">Your analysis will include</p>
            {[
              "Source-linked obligations",
              "Evidence-only conflict review",
              "Seven technical control topics",
              "Human validation checklist",
            ].map((t) => (
              <div key={t} className="flex items-center gap-3 text-xs">
                <CheckCircle2 className="text-primary" size={16} />
                {t}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
const agents = [
  {
    name: "Legal Research Agent",
    icon: BookOpen,
    desc: "Retrieve selected source excerpts and check provenance.",
  },
  {
    name: "Regulation Mapping Agent",
    icon: Network,
    desc: "Match jurisdiction and industry to potential obligations.",
  },
  {
    name: "Conflict Detection Agent",
    icon: GitCompareArrows,
    desc: "Compare evidence for incompatible applicable duties.",
  },
  {
    name: "Architecture Engineering Agent",
    icon: Blocks,
    desc: "Produce traceable controls and flag unsupported topics.",
  },
  {
    name: "Compliance Validation Agent",
    icon: ShieldCheck,
    desc: "Keep the result a draft pending professional review.",
  },
];
export function AgentsView() {
  const { product, clauses, setHasRun, hasRun } = useWorkspace();
  const [step, setStep] = useState(hasRun ? 5 : -1);
  const [running, setRunning] = useState(false);
  const result = analyze(product, clauses);
  async function run() {
    setRunning(true);
    for (let i = 0; i < 5; i++) {
      setStep(i);
      await new Promise((resolve) => setTimeout(resolve, 550));
    }
    setStep(5);
    setRunning(false);
    setHasRun(true);
  }
  const details = [
    `${result.clauses.length} retrieved excerpts selected. Unverified uploads excluded.`,
    `${product.jurisdictions.join(" + ")}; ${product.industry}. Applicability remains subject to legal scope review.`,
    "0 evidenced incompatible real obligations. Different duties are not automatically conflicts.",
    "7 control topics drafted. Localization and transfer legality remain UNVERIFIED.",
    "Legal review required. No compliance declaration or certification made.",
  ];
  return (
    <>
      <PageHeading
        title="Multi-agent analysis"
        description={`Five simulated agents examine ${product.name.toLowerCase()}.`}
        action={
          <Button disabled={running} onClick={() => void run()}>
            <Play />
            {running ? "Running simulation…" : "Run simulation"}
          </Button>
        }
      />
      <Notice>
        SIMULATED AI · Deterministic local processing, not autonomous legal research or live model
        calls. Results are limited to the retrieved sample corpus.
      </Notice>
      <div className="space-y-3">
        {agents.map((a, i) => (
          <section
            className={`panel p-5 ${running && step === i ? "border-primary" : ""}`}
            key={a.name}
          >
            <div className="flex items-start gap-4">
              <div className={`metric-icon ${running && step === i ? "agent-running" : ""}`}>
                <a.icon size={18} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap justify-between gap-2">
                  <h2 className="text-sm font-semibold">{a.name}</h2>
                  <span className={`pill ${step > i ? "success" : step === i ? "blue" : ""}`}>
                    {step > i ? "Completed" : step === i ? "Processing" : "Waiting"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{a.desc}</p>
                {step > i && (
                  <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed">
                    {details[i]}
                  </p>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
      {step === 5 && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span role="status" className="mr-auto text-xs text-success">
            Simulation completed · draft ready for review
          </span>
          <Button asChild variant="outline">
            <Link to="/conflicts">
              Review conflicts <ArrowRight />
            </Link>
          </Button>
          <Button asChild>
            <Link to="/architecture">
              View architecture <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}
export function ConflictsView() {
  const { product, clauses, amendment } = useWorkspace();
  const matched = analyze(product, clauses).clauses;
  const sim = amendment ? evaluateAmendment(amendment, matched) : null;
  const gdpr = matched.find((c) => c.id === "gdpr-32");
  const dpdp = matched.find((c) => c.id === "dpdp-8");
  return (
    <>
      <PageHeading
        title="Conflict matrix"
        description="A difference between regulations is not a conflict. Incompatibility needs evidence and confirmed applicability."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          ["Real statutory conflicts", "0"],
          ["Potentially relevant excerpts", String(matched.length)],
          ["Simulated incompatibilities", sim?.incompatible ? "1" : "0"],
        ].map(([l, v]) => (
          <div className="panel p-5" key={l}>
            <p className="text-xs text-muted-foreground">{l}</p>
            <p className="mt-3 text-3xl font-bold">{v}</p>
          </div>
        ))}
      </div>
      <Notice>
        No incompatible real statutory obligations are demonstrated in this limited sample. This is
        not a finding that no conflict exists in full legislation. Applicability and omitted
        provisions remain subject to review.
      </Notice>
      {gdpr && dpdp && (
        <section className="panel mb-5">
          <div className="panel-heading">
            <div>
              <h2 className="text-sm font-semibold">Security safeguards · EU ↔ India</h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Compatible duties, not a statutory conflict
              </p>
            </div>
            <span className="pill success">No evidenced conflict</span>
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-2">
            <Evidence clause={gdpr} />
            <Evidence clause={dpdp} />
          </div>
          <div className="border-t border-border p-6 text-xs leading-7">
            <p>
              <strong>Obligations:</strong> Risk-appropriate GDPR security and reasonable DPDP
              safeguards.
            </p>
            <p className="mt-2">
              <strong>Explanation:</strong> Neither retrieved clause prevents meeting the other
              duty. Current DPDP applicability is unverified.
            </p>
            <p className="mt-2">
              <strong>Engineering resolution:</strong> Use a shared risk-assessed safeguard baseline
              with jurisdiction-specific legal validation.
            </p>
          </div>
        </section>
      )}
      {sim?.incompatible && sim.evidence && (
        <section className="panel border-warning/30 p-6">
          <span className="pill warning mb-4">SIMULATED — not real legislation</span>
          <h2 className="mb-4 text-sm font-semibold">Counterfactual breach-notification rule</h2>
          <Evidence clause={sim.evidence} />
          <div className="mt-5 border-t border-border pt-5 text-xs leading-7">
            <p>
              <strong>Simulated clause — EU:</strong> “{amendment?.text}”
            </p>
            <p>
              <strong>Conflict explanation:</strong> A rule prohibiting notice before{" "}
              {amendment?.hours} hours is incompatible with the applicable 72-hour GDPR notification
              requirement in cases where notification is required and feasible.
            </p>
            <p>
              <strong>Resolution:</strong> Reject the counterfactual delay. Retain
              without-undue-delay notification and the 72-hour safeguard, conditional on Article
              33(1); document reasons for any delay.
            </p>
          </div>
        </section>
      )}
      {!gdpr || !dpdp ? (
        <div className="panel p-6 text-xs text-muted-foreground">
          No cross-jurisdiction comparison available for this context.{" "}
          <Link className="text-primary" to="/analyzer">
            Update product context.
          </Link>
        </div>
      ) : null}
    </>
  );
}
export function ArchitectureView() {
  const { product, clauses } = useWorkspace();
  const matched = analyze(product, clauses).clauses;
  const icons = [Globe2, LockKeyhole, KeyRound, Network, ScrollText, Trash2, Bell];
  return (
    <>
      <PageHeading
        title="Architecture generator"
        description="Traceable engineering recommendations, not an implementation or compliance certification."
        action={
          <Button asChild variant="outline">
            <Link to="/reports">
              <Download />
              Export specifications
            </Link>
          </Button>
        }
      />
      <section className="mb-6 border-y border-border py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Reference control architecture</h2>
          <span className="pill blue">Engineering draft</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flow-node">
            <Globe2 size={18} className="text-primary" />
            Regional ingress
          </div>
          <ArrowRight size={16} className="text-muted-foreground" />
          <div className="flow-node">
            <KeyRound size={18} className="text-success" />
            Identity & access
          </div>
          <ArrowRight size={16} className="text-muted-foreground" />
          <div className="flow-node">
            <Database size={18} className="text-info" />
            Protected data services
          </div>
          <ArrowRight size={16} className="text-muted-foreground" />
          <div className="flow-node">
            <ScrollText size={18} className="text-warning" />
            Audit & response
          </div>
        </div>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        {specifications.map((s, i) => {
          const Icon = icons[i] || Blocks;
          const evidence = s.ids.flatMap((id) => matched.filter((c) => c.id === id));
          return (
            <article key={s.title} className="panel p-6">
              <div className="mb-4 flex items-center gap-3">
                <Icon size={20} className="text-primary" />
                <h2 className="flex-1 text-sm font-semibold">{s.title}</h2>
              </div>
              <p className="text-xs leading-7 text-muted-foreground">{s.detail}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className={`pill ${evidence.length ? "blue" : "warning"}`}>
                  {evidence.length ? s.status : "UNVERIFIED"}
                </span>
                {evidence.map((c) => (
                  <span key={c.id} className="pill">
                    {c.law} {c.section}
                  </span>
                ))}
              </div>
              {!evidence.length && (
                <p className="mt-3 text-[10px] text-warning">
                  No applicable retrieved evidence for this product context.
                </p>
              )}
              <details className="mt-4 text-xs">
                <summary className="cursor-pointer text-primary">Inspect source evidence</summary>
                <div className="mt-4 space-y-5">
                  {evidence.map((c) => (
                    <Evidence key={c.id} clause={c} />
                  ))}
                  {!evidence.length && (
                    <p className="text-muted-foreground">
                      Legal basis is unverified. Professional review required.
                    </p>
                  )}
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </>
  );
}
export function AmendmentsView() {
  const { amendment, setAmendment, product, clauses } = useWorkspace();
  const [kind, setKind] = useState<Amendment["kind"]>("deadline");
  const [hours, setHours] = useState(96);
  const [custom, setCustom] = useState("");
  const [error, setError] = useState("");
  const matched = analyze(product, clauses).clauses;
  const result = amendment ? evaluateAmendment(amendment, matched) : null;
  function apply() {
    if (kind === "custom" && !custom.trim()) {
      setError("Add text for your simulated amendment.");
      return;
    }
    setError("");
    setAmendment({
      kind,
      hours,
      text:
        kind === "deadline"
          ? `A controller must not notify the supervisory authority before ${hours} hours after becoming aware of a personal data breach.`
          : kind === "localization"
            ? "All customer personal data must be stored and processed exclusively within the originating jurisdiction."
            : custom,
    });
  }
  return (
    <>
      <PageHeading
        title="Amendment simulator"
        description="Stress-test engineering drafts with counterfactual rules. Real statutory safeguards never change."
        action={
          amendment ? (
            <Button variant="outline" onClick={() => setAmendment(null)}>
              <RotateCcw />
              Reset scenario
            </Button>
          ) : undefined
        }
      />
      <Notice>
        Every amendment here is SIMULATED, not real legislation. Unsupported custom amendments
        remain UNVERIFIED. This tool does not change actual law or relax mandatory rights and
        deadlines.
      </Notice>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel p-6">
          <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold">
            <FlaskConical size={18} className="text-primary" />
            Create a counterfactual
          </h2>
          <label className="block text-xs">
            Scenario
            <select
              className="field mt-2"
              value={kind}
              onChange={(e) => setKind(e.target.value as Amendment["kind"])}
            >
              <option value="deadline">Prohibit early breach notification</option>
              <option value="localization">Mandatory regional localization</option>
              <option value="custom">Custom simulated amendment</option>
            </select>
          </label>
          {kind === "deadline" && (
            <label className="mt-5 block text-xs">
              Notification prohibited before (hours)
              <input
                className="field mt-2"
                type="number"
                min={1}
                max={720}
                value={hours}
                onChange={(e) => setHours(Math.max(1, Math.min(720, Number(e.target.value) || 1)))}
              />
              <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                This intentionally incompatible hypothetical tests whether the existing 72-hour GDPR
                safeguard remains protected.
              </p>
            </label>
          )}
          {kind === "custom" && (
            <label className="mt-5 block text-xs">
              Simulated clause
              <textarea
                className="field mt-2 min-h-36"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="Enter a counterfactual amendment…"
              />
            </label>
          )}
          {kind === "localization" && (
            <p className="mt-5 text-xs leading-7 text-muted-foreground">
              Simulated rule: customer personal data must be stored and processed exclusively within
              the originating jurisdiction. Impact: regional storage and transfer controls need
              manual review.
            </p>
          )}
          {error && (
            <p className="mt-3 text-xs text-warning" role="alert">
              {error}
            </p>
          )}
          <Button className="mt-6" onClick={apply}>
            <Play />
            Apply simulated amendment
          </Button>
        </section>
        <section className="panel p-6">
          <h2 className="mb-5 text-sm font-semibold">Specification impact</h2>
          {!result ? (
            <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-muted-foreground">
              <FlaskConical size={30} />
              <p className="text-xs">No simulated amendment applied</p>
            </div>
          ) : (
            <div>
              <span role="status" className="pill warning mb-4">
                {result.status}
              </span>
              <p className="text-xs leading-7">{amendment?.text}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-border py-5">
                <div>
                  <p className="eyebrow">Before</p>
                  <p className="mt-2 text-xs">Draft · legal review</p>
                </div>
                <div>
                  <p className="eyebrow">After simulation</p>
                  <p className="mt-2 text-xs text-warning">
                    {result.incompatible ? "Counterfactual rejected" : "Manual review required"}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-7 text-muted-foreground">
                {result.incompatible
                  ? "Affected control: breach notification. The hypothetical ban on early notification is rejected; the real duty remains without undue delay and, where feasible, within 72 hours of awareness, with its statutory risk exception and documented reasons for delay."
                  : "No evidenced statutory conflict declared. Localization, access boundaries, and custom text require legal validation before any control changes."}
              </p>
              {result.evidence && (
                <div className="mt-5">
                  <Evidence clause={result.evidence} />
                </div>
              )}
              <Button asChild variant="outline" className="mt-5">
                <Link to="/conflicts">
                  Inspect comparison <ArrowRight />
                </Link>
              </Button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
export function ReportsView() {
  const { product, clauses, amendment, hasRun } = useWorkspace();
  const [format, setFormat] = useState("Markdown");
  const [downloaded, setDownloaded] = useState(false);
  const report = reportText(product, clauses, amendment);
  function download() {
    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `lexiguard-compliance-report.${format === "Markdown" ? "md" : "txt"}`;
    anchor.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  }
  return (
    <>
      <PageHeading
        title="Compliance reports"
        description="Download a portable engineering draft with exact excerpts, source links, and simulation boundaries."
      />
      <div className="mb-6 flex flex-wrap items-center gap-4 border-y border-border py-5">
        <div className="metric-icon">
          <FileText size={20} />
        </div>
        <div className="mr-auto">
          <h2 className="text-sm font-semibold">{product.name}</h2>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {hasRun ? "Latest local analysis" : "Demonstration analysis"} ·{" "}
            {product.jurisdictions.join(" + ")}
          </p>
        </div>
        <select
          aria-label="Report format"
          className="field w-auto"
          value={format}
          onChange={(e) => setFormat(e.target.value)}
        >
          <option>Markdown</option>
          <option>Plain text</option>
        </select>
        <Button onClick={download}>
          <Download />
          Download report
        </Button>
      </div>
      {downloaded && (
        <p role="status" className="mb-5 text-xs text-success">
          Report downloaded with evidence and legal-review warnings.
        </p>
      )}
      <Notice>
        Draft only. No compliance certification. The report includes unverified topics, scope
        limitations, real source evidence, and clearly labeled simulated amendments.
      </Notice>
      <section className="panel">
        <div className="panel-heading">
          <h2 className="text-sm font-semibold">Report preview</h2>
          <span className="pill warning">Legal review required</span>
        </div>
        <pre className="max-h-[700px] overflow-y-auto whitespace-pre-wrap break-words p-6 font-sans text-xs leading-7 text-muted-foreground">
          {report}
        </pre>
      </section>
    </>
  );
}
