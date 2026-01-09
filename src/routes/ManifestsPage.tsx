import { Link } from "react-router-dom";
import { useCreateManifest, useHypotheses, useManifests } from "../api/hooks";
import Card from "../components/common/Card";
import { useState } from "react";

export default function ManifestsPage() {
  const { data, isLoading } = useManifests();
  const hyps = useHypotheses();
  const create = useCreateManifest();
  const [hypothesisId, setHypothesisId] = useState<string>("");

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 12 }}>
      <Card title="Experiments (Manifests)">
        {isLoading ? "Loading..." : null}
        <ul>
          {Array.isArray(data) &&
            data.map((m: any) => (
              <li key={m.id}>
                <Link to={`/experiments/${m.id}`}>{m.name}</Link> <span style={{ color: "#666" }}>{m.locked ? "(locked)" : ""}</span>
              </li>
            ))}
        </ul>
      </Card>

      <Card title="New Manifest">
        <div style={{ display: "grid", gap: 8 }}>
          <label>
            Hypothesis
            <select value={hypothesisId} onChange={(e) => setHypothesisId(e.target.value)} style={{ width: "100%" }}>
              <option value="">Select…</option>
              {Array.isArray(hyps.data) &&
                hyps.data.map((h: any) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
            </select>
          </label>
          <button
            onClick={() =>
              create.mutate({
                hypothesis_id: hypothesisId,
                name: `Manifest ${new Date().toISOString()}`,
                manifest_json: {},
              })
            }
            disabled={!hypothesisId}
            style={{ padding: "10px 12px" }}
          >
            Create
          </button>
        </div>
      </Card>
    </div>
  );
}
