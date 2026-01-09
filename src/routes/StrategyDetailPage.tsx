import { useParams, Link } from "react-router-dom";
import { useStrategy, useStartLive } from "../api/hooks";
import Card from "../components/common/Card";

export default function StrategyDetailPage() {
  const { strategyId } = useParams();
  const { data, isLoading } = useStrategy(strategyId ?? "");
  const startLive = useStartLive();
  const s: any = data;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Strategy detail">
        {isLoading ? "Loading..." : null}
        {s ? (
          <div style={{ display: "grid", gap: 8 }}>
            <div><b>Name:</b> {s.name}</div>
            <div><b>Readiness:</b> {s.readiness}</div>
            <div><b>Version:</b> {s.version}</div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={async () => {
                  const inst: any = await startLive.mutateAsync({ strategy_id: s.id, mode: "SHADOW" });
                  window.location.href = `/live/${inst.id}`;
                }}
                style={{ padding: "8px 10px" }}
                disabled={s.readiness !== "APPROVED_FOR_SHADOW" && s.readiness !== "APPROVED_FOR_PAPER" && s.readiness !== "APPROVED_FOR_LIVE"}
              >
                Start Shadow
              </button>

              <button
                onClick={async () => {
                  const inst: any = await startLive.mutateAsync({ strategy_id: s.id, mode: "PAPER" });
                  window.location.href = `/live/${inst.id}`;
                }}
                style={{ padding: "8px 10px" }}
                disabled={s.readiness !== "APPROVED_FOR_PAPER" && s.readiness !== "APPROVED_FOR_LIVE"}
              >
                Start Paper
              </button>
            </div>

            <div style={{ fontSize: 12, color: "#666" }}>
              Approvals are enforced server-side. In this MVP, approve via API endpoints:
              POST /api/strategies/&lt;id&gt;/approve_shadow or /approve_paper
            </div>
          </div>
        ) : null}
      </Card>

      {s ? (
        <Card title="Related run">
          <Link to={`/runs/${s.run_id}`}>Open run</Link>
        </Card>
      ) : null}
    </div>
  );
}
