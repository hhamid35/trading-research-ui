import { useParams } from "react-router-dom";
import { useRun, useCreateStrategy } from "../api/hooks";
import Card from "../components/common/Card";
import WsLogStream from "../components/common/WsLogStream";
import { Button } from "../components/ui/button";
import { useUIStore } from "../store/ui";

export default function RunDetailPage() {
  const { runId } = useParams();
  const { data, isLoading } = useRun(runId ?? "");
  const createStrategy = useCreateStrategy();
  const pinRun = useUIStore((s) => s.pinRun);

  const r: any = data;

  return (
    <div className="grid gap-6">
      <Card title="Run detail">
        {isLoading ? "Loading..." : null}
        {r ? (
          <div className="grid gap-3 text-sm">
            <div><b>Status:</b> {r.status}</div>
            <div><b>Artifacts dir:</b> {r.artifacts_dir}</div>
            <div>
              <b>Metrics:</b>
              <pre className="mt-2 rounded-lg border bg-muted/40 p-3 text-xs">{JSON.stringify(r.summary_metrics, null, 2)}</pre>
            </div>

            {Array.isArray(r.warnings) && r.warnings.length ? (
              <div>
                <b>Warnings:</b>
                <ul className="mt-1 space-y-1">
                  {r.warnings.map((w: string, i: number) => (
                    <li key={i} className="text-destructive">{w}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => pinRun(r.id)}>Pin</Button>
              <Button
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
              >
                Promote to Strategy (Draft)
              </Button>
            </div>
          </div>
        ) : null}
      </Card>

      {runId ? <WsLogStream path={`/api/runs/ws/runs/${runId}`} title="Run logs (WebSocket)" /> : null}
    </div>
  );
}
