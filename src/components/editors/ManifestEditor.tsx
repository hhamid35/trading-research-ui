import { useMemo, useState } from "react";
import Card from "../common/Card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

export default function ManifestEditor({
  initial,
  onSave,
}: {
  initial?: Record<string, unknown>;
  onSave: (json: Record<string, unknown>) => void;
}) {
  const defaultJson = useMemo(
    () =>
      initial ?? {
        dataset: { symbol: "NQ", provider: "ibkr", start: "2025-10-01", end: "2025-12-31", session: "RTH", include: ["L1_QUOTE", "TRADE"] },
        features: [{ name: "microprice_minus_mid", params: {} }],
        labels: [{ name: "fwd_mid_return", params: { horizons_ms: [200, 500, 1000] } }],
        model: { type: "logistic", params: { l2: 1.0 } },
        policy: { type: "threshold", params: { entry: 0.55, exit: 0.5 } },
        execution: { order_type: "MARKET", latency_ms: 15, fees_per_contract: 1.25, slippage_model: "fixed_ticks", slippage_params: { market_ticks: 1.0 } },
        backtest: { starting_equity: 100000, max_contracts: 1, max_daily_loss: 2000 },
        evaluation: { walk_forward: { train_days: 30, test_days: 10, embargo_seconds: 5 }, metrics: ["after_cost_expectancy", "max_drawdown"] },
      },
    [initial]
  );

  const [text, setText] = useState<string>(JSON.stringify(defaultJson, null, 2));
  const [err, setErr] = useState<string | null>(null);

  function save() {
    try {
      const parsed = JSON.parse(text);
      setErr(null);
      onSave(parsed);
    } catch (e: any) {
      setErr(e.message ?? "Invalid JSON");
    }
  }

  return (
    <Card title="Manifest JSON (MVP editor)">
      <Textarea value={text} onChange={(e) => setText(e.target.value)} className="min-h-[360px] font-mono text-xs" />
      {err ? <div className="mt-2 text-sm text-destructive">{err}</div> : null}
      <Button onClick={save} className="mt-3">Save</Button>
    </Card>
  );
}
