import { describe, it, expect } from "vitest";
import { analyze, corpus, evaluateAmendment, reportText, sampleProduct } from "@/lib/legal-engine";
describe("Legal safety guardrails", () => {
  it("never uses unsupported uploaded documents as verified legal evidence", () => {
    const upload = { ...corpus[0], id: "unsupported", verified: false } as (typeof corpus)[number];
    expect(analyze(sampleProduct, [upload]).clauses).toHaveLength(0);
  });
  it("only maps evidence for selected jurisdictions", () => {
    expect(
      analyze({ ...sampleProduct, jurisdictions: ["India"] }, corpus).clauses.map((c) => c.id),
    ).toEqual(["dpdp-8"]);
  });
  it("does not declare conflict from different compatible obligations", () => {
    expect(analyze(sampleProduct, corpus).conflicts).toEqual([]);
  });
  it("preserves the GDPR 72-hour safeguard against a simulated 96-hour delay", () => {
    const result = evaluateAmendment(
      { kind: "deadline", hours: 96, text: "Simulated notice prohibition" },
      corpus,
    );
    expect(result.incompatible).toBe(true);
    expect(result.effectiveDeadline).toBe(72);
    expect(result.evidence?.id).toBe("gdpr-33");
  });
  it("requires retrieved applicable evidence before declaring a simulated conflict", () => {
    expect(
      evaluateAmendment({ kind: "deadline", hours: 96, text: "Simulated" }, []).incompatible,
    ).toBe(false);
  });
  it("does not declare a statutory conflict from unsupported custom amendments", () => {
    const result = evaluateAmendment({ kind: "custom", hours: 96, text: "Unknown rule" }, corpus);
    expect(result.incompatible).toBe(false);
    expect(result.status).toBe("UNVERIFIED — manual review required");
  });
  it("only includes retrieved exact quotations in source evidence for reports", () => {
    const report = reportText(sampleProduct, corpus, null);
    for (const clause of corpus) {
      expect(report).toContain(clause.quote);
      expect(report).toContain(clause.source);
    }
  });
  it("does not map DORA to non-financial product contexts", () => {
    expect(
      analyze({ ...sampleProduct, industry: "Healthcare" }, corpus).clauses.some(
        (c) => c.law === "DORA",
      ),
    ).toBe(false);
  });
});
