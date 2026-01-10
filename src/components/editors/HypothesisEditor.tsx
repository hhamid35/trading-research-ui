import { useMemo, useState } from "react";
import type { HypothesisCreate } from "../../types/dto";
import Card from "../common/Card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export default function HypothesisEditor({ onSubmit }: { onSubmit: (h: HypothesisCreate) => void }) {
  const [form, setForm] = useState<HypothesisCreate>({
    name: "",
    mechanism: "",
    falsifiable_prediction: "",
    null_hypothesis: "No conditional edge after costs.",
    decision_timing: "on_trade_event",
    horizons_ms: [200, 500, 1000],
    primary_metrics: ["after_cost_expectancy", "max_drawdown"],
    acceptance_criteria: [],
    tradability_constraints: "",
    failure_modes: [],
    tags: [],
  });

  const [horizonsText, setHorizonsText] = useState("200, 500, 1000");
  const [metricsText, setMetricsText] = useState("after_cost_expectancy, max_drawdown");
  const [failureModesText, setFailureModesText] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [acceptanceText, setAcceptanceText] = useState("[{\n  \"metric\": \"after_cost_expectancy\",\n  \"operator\": \">=\",\n  \"value\": 0.02\n}]");

  const parsedAcceptance = useMemo(() => {
    try {
      const parsed = JSON.parse(acceptanceText);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [acceptanceText]);

  return (
    <Card title="New Hypothesis">
      <div className="grid gap-3">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Name</label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Mechanism (why this should work)</label>
          <Textarea value={form.mechanism} onChange={(e) => setForm({ ...form, mechanism: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Falsifiable prediction</label>
          <Textarea value={form.falsifiable_prediction} onChange={(e) => setForm({ ...form, falsifiable_prediction: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Null hypothesis</label>
          <Input value={form.null_hypothesis} onChange={(e) => setForm({ ...form, null_hypothesis: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Decision timing</label>
          <Input value={form.decision_timing} onChange={(e) => setForm({ ...form, decision_timing: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Horizons (ms)</label>
          <Input value={horizonsText} onChange={(e) => setHorizonsText(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Primary metrics</label>
          <Input value={metricsText} onChange={(e) => setMetricsText(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Acceptance criteria (JSON array)</label>
          <Textarea value={acceptanceText} onChange={(e) => setAcceptanceText(e.target.value)} rows={4} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Tradability constraints</label>
          <Textarea value={form.tradability_constraints ?? ""} onChange={(e) => setForm({ ...form, tradability_constraints: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Failure modes</label>
          <Input value={failureModesText} onChange={(e) => setFailureModesText(e.target.value)} placeholder="comma-separated" />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Tags</label>
          <Input value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="comma-separated" />
        </div>

        <Button
          onClick={() =>
            onSubmit({
              ...form,
              horizons_ms: horizonsText.split(",").map((v) => Number(v.trim())).filter((v) => !Number.isNaN(v)),
              primary_metrics: metricsText.split(",").map((v) => v.trim()).filter(Boolean),
              acceptance_criteria: parsedAcceptance,
              failure_modes: failureModesText.split(",").map((v) => v.trim()).filter(Boolean),
              tags: tagsText.split(",").map((v) => v.trim()).filter(Boolean),
            })
          }
        >
          Create
        </Button>
      </div>
    </Card>
  );
}
