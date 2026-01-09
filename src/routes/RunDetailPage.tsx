import { useParams } from "react-router-dom";
import { useRun, useCreateStrategy } from "../api/hooks";
import Card from "../components/common/Card";
import WsLogStream from "../components/common/WsLogStream";
import { useUIStore } from "../store/ui";

export default function RunDetailPage() {
  const { runId } = useParams();
  const { data, isLoading } = useRun(runId ?? "");
  const createStrategy = useCreateStrategy();
  const pinRun = useUIStore((s) => s.pinRun);

  const r: any = data;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Run detail">
        {isLoading ? "Loading..." : null}
        {r ? (
          <div style={{ display: "grid", gap: 8 }}>
            <div><b>Status:</b> {r.status}</div>
            <div><b>Artifacts dir:</b> {r.artifacts_dir}</div>
            <div><b>Metrics:</b><pre style={{ background: "#fafafa", padding: 8, borderRadius: 8 }}>{JSON.stringify(r.metrics, null, 2)}</pre></div>

            {Array.isArray(r.warnings) && r.warnings.length ? (
              <div>
                <b>Warnings:</b>
                <ul>{r.warnings.map((w: string, i: number) => <li key={i} style={{ color: "crimson" }}>{w}</li>)}</ul>
              </div>
            ) : null}

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => pinRun(r.id)} style={{ padding: "8px 10px" }}>Pin</button>
              <button
                onClick={() =>
                  createStrategy.mutate({
                    name: `Strategy from ${r.id}`,
                    run_id: r.id,
                    manifest_id: r.manifest_id,
                    hypothesis_id: r.hypothesis_id,
                    version: "0.1.0",
                    parameters: {},
                    monitoring_spec: {},
                  })
                }
                disabled={r.status !== "SUCCEEDED"}
                style={{ padding: "8px 10px" }}
              >
                Promote to Strategy (Draft)
              </button>
            </div>
          </div>
        ) : null}
      </Card>

      {runId ? <WsLogStream path={`/api/runs/ws/runs/${runId}`} title="Run logs (WebSocket)" /> : null}
    </div>
  );
}
