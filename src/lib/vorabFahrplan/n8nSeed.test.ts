// The seed flag of pc-research (plan 2 Task 6): only the operator trigger „Seed (Operator)“, which
// pc-seed calls inside n8n, may set it. A seed key in the public webhook body must be ignored, so a
// caller with the secret can never lift the caps or skip the deliver. Runs the exported Plan code.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

type Node = { name: string; type: string; parameters: Record<string, unknown> };
type Wf = { nodes: Node[]; connections: Record<string, { main: { node: string }[][] }>; settings: Record<string, unknown> };
const wf: Wf = JSON.parse(readFileSync(join(process.cwd(), "n8n/prozess-check/workflows/pc-research.json"), "utf8"));
const node = (name: string) => wf.nodes.find((n) => n.name === name)!;
const ziele = (name: string, out: number) => (wf.connections[name]?.main[out] ?? []).map((c) => c.node);

const cfg = JSON.parse(String(node("Config").parameters.jsonOutput));
const planCode = String(node("Plan").parameters.jsCode);

const job = (extra: Record<string, unknown> = {}) => ({
  jobId: "0a6f1c2e-5a7d-4e8f-9a1b-2c3d4e5f0c13", createdAt: "2026-11-24T08:00:00.000Z",
  programme: ["Foo", "Bar"], bereiche: ["anfragen"], stunden: { anfragen: 2 }, nervt: "anfragen", frischeRecherche: true, ...extra,
});

/** Runs the Plan node as n8n would, with the given trigger as the only executed entry. */
function plan(trigger: "Webhook" | "Seed (Operator)", data: unknown, rows: unknown[] = []) {
  const run: Record<string, { json: unknown }> = { Config: { json: cfg } };
  run[trigger] = trigger === "Webhook" ? { json: { headers: {}, body: data } } : { json: data };
  const $ = (name: string) => ({
    isExecuted: name in run,
    first: () => { if (!(name in run)) throw new Error(`unexecuted ${name}`); return run[name]; },
  });
  const $input = { all: () => rows.map((json) => ({ json })) }; // empty library: every program is unknown
  const tag = (d: Date) => ({ setZone: (timeZone: string) => ({ toFormat: () => new Intl.DateTimeFormat("de-DE", { timeZone, dateStyle: "medium" }).format(d) }) });
  const DateTime = { now: () => tag(new Date("2026-11-24T08:00:00Z")), fromJSDate: tag };
  const out = new Function("$", "$input", "DateTime", planCode)($, $input, DateTime);
  return out[0].json as { seed: boolean; job: Record<string, unknown>; queue: unknown[]; capsGetroffen: string[]; erlaubte: string[] };
}

describe("pc-research source dates", () => {
  const ALT = "https://alt.example/hilfe";
  const DOKU = "https://alt.example/api";
  const NEU = "https://neu.example/hilfe";
  const zeile = { key: "foo", aliases: "[]", name: "Foo", gefunden: true, quellen: JSON.stringify([ALT, NEU]), api: JSON.stringify({ doku: DOKU }), researchedAt: "2026-11-02T23:30:00.000Z", reviewed: true };

  it("sends the library's research day for its sources and none for a source read in this run", () => {
    const S = plan("Webhook", job({ programme: ["Foo"] }), [zeile]);
    S.erlaubte.push(NEU); // this run found the page again
    const run = (code: string, $input: unknown, $: unknown) => new Function("$", "$input", code)($, $input)[0].json;
    const prep = run(String(node("Synthese vorbereiten").parameters.jsCode), { first: () => ({ json: S }) }, () => ({ first: () => ({ json: cfg }) }));
    expect(prep.quellenDatum).toEqual({ [ALT]: "03.11.2026", [DOKU]: "03.11.2026" }); // 23:30 UTC is the next day in Berlin
    expect(JSON.stringify(prep.body)).not.toContain("03.11.2026"); // the model's input stays as it was

    const antwort = { stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ pdf: {}, dossier: {} }) }] };
    const ende = run(String(node("Synthese auswerten").parameters.jsCode), { first: () => ({ json: antwort }) }, (n: string) => ({ first: () => ({ json: n === "Config" ? cfg : prep }) }));
    expect(ende.payload).toMatchObject({ fallback: false, quellenDatum: prep.quellenDatum });
  });
});

describe("pc-research seed flag", () => {
  it("keeps the per-lead stop at 1.30 USD, so a fresh program plus the website fits (Ruling X amended 2026-11-25)", () => {
    expect(cfg.caps.runKostenStopUsd).toBe(1.3);
    expect(cfg.schaetzungUsd.recherche + cfg.schaetzungUsd.website).toBeLessThanOrEqual(cfg.caps.runKostenStopUsd);
  });
  it("ignores seed: true on the public webhook and keeps the caps", () => {
    const s = plan("Webhook", job({ seed: true }));
    expect(s.seed).toBe(false);
    expect(s.job).not.toHaveProperty("seed");
    expect(s.queue).toHaveLength(cfg.caps.frischeProgrammeProLead);
    expect(s.capsGetroffen).toContain("programme");
  });
  it("lets the operator trigger alone decide seed mode", () => {
    expect(plan("Seed (Operator)", job({ programme: ["Foo"] })).seed).toBe(true);
  });
  it("still checks the job on the seed path", () => {
    expect(() => plan("Seed (Operator)", job({ programme: "Foo" }))).toThrow(/programme/);
  });
  it("wires seed runs to the library only: no synthesis, no deliver", () => {
    expect(node("Seed (Operator)").type).toBe("n8n-nodes-base.executeWorkflowTrigger");
    expect(ziele("Programm offen?", 1)).toEqual(["Seed?"]);
    expect(ziele("Seed?", 0)).toEqual(["Seed abschließen"]);
    expect(ziele("Seed?", 1)).toEqual(["Website lesen?"]);
    expect(wf.connections["Seed abschließen"]).toBeUndefined();
    expect(node("Seed?").parameters).toMatchObject({ conditions: { conditions: [{ leftValue: "={{ $json.seed === true }}" }] } });
  });
  it("lets only the listed caller start the seed trigger", () => {
    expect(wf.settings.callerPolicy).toBe("workflowsFromAList");
    expect(String(wf.settings.callerIds)).toMatch(/^\w+$/);
  });
});
