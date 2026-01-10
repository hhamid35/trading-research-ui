import { Link } from "react-router-dom";
import { useCreateManifest, useHypotheses, useManifests } from "../api/hooks";
import Card from "../components/common/Card";
import { Button } from "../components/ui/button";
import { useState } from "react";

export default function ManifestsPage() {
  const { data, isLoading } = useManifests();
  const hyps = useHypotheses();
  const create = useCreateManifest();
  const [hypothesisId, setHypothesisId] = useState<string>("");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <Card title="Experiments (Manifests)">
        {isLoading ? "Loading..." : null}
        <ul className="mt-3 space-y-2 text-sm">
          {Array.isArray(data) &&
            data.map((m: any) => (
              <li key={m.id} className="rounded-lg border px-3 py-2">
                <Link to={`/experiments/${m.id}`} className="font-medium text-primary">
                  {m.name}
                </Link>
                <span className="ml-2 text-xs text-muted-foreground">{m.locked ? "(locked)" : ""}</span>
              </li>
            ))}
        </ul>
      </Card>

      <Card title="New Manifest">
        <div className="grid gap-3 text-sm">
          <label className="grid gap-2">
            <span className="font-medium">Hypothesis</span>
            <select
              value={hypothesisId}
              onChange={(e) => setHypothesisId(e.target.value)}
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">Select…</option>
              {Array.isArray(hyps.data) &&
                hyps.data.map((h: any) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
            </select>
          </label>
          <Button
            onClick={() =>
              create.mutate({
                hypothesis_id: hypothesisId,
                name: `Manifest ${new Date().toISOString()}`,
                manifest_json: {},
              })
            }
            disabled={!hypothesisId}
          >
            Create
          </Button>
        </div>
      </Card>
    </div>
  );
}
