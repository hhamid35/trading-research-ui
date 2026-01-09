import { useState } from "react";
import type { HypothesisCreate } from "../../types/dto";
import Card from "../common/Card";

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
    source_refs: [],
  });

  return (
    <Card title="New Hypothesis">
      <div style={{ display: "grid", gap: 8 }}>
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ width: "100%" }} />
        </label>
        <label>
          Mechanism
          <textarea value={form.mechanism} onChange={(e) => setForm({ ...form, mechanism: e.target.value })} style={{ width: "100%", height: 80 }} />
        </label>
        <label>
          Falsifiable prediction
          <textarea value={form.falsifiable_prediction} onChange={(e) => setForm({ ...form, falsifiable_prediction: e.target.value })} style={{ width: "100%", height: 60 }} />
        </label>
        <label>
          Tradability constraints
          <textarea value={form.tradability_constraints ?? ""} onChange={(e) => setForm({ ...form, tradability_constraints: e.target.value })} style={{ width: "100%", height: 50 }} />
        </label>

        <button onClick={() => onSubmit(form)} style={{ padding: "10px 12px" }}>
          Create
        </button>
      </div>
    </Card>
  );
}
