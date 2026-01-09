import { Link } from "react-router-dom";
import { useCreateHypothesis, useHypotheses } from "../api/hooks";
import Card from "../components/common/Card";
import HypothesisEditor from "../components/editors/HypothesisEditor";

export default function HypothesesPage() {
  const { data, isLoading, error } = useHypotheses();
  const create = useCreateHypothesis();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 12 }}>
      <Card title="Hypotheses">
        {isLoading ? "Loading..." : null}
        {error ? <div style={{ color: "crimson" }}>{String(error)}</div> : null}
        <ul>
          {Array.isArray(data) &&
            data.map((h: any) => (
              <li key={h.id}>
                <Link to={`/hypotheses/${h.id}`}>{h.name}</Link> <span style={{ color: "#666" }}>({h.status})</span>
              </li>
            ))}
        </ul>
      </Card>

      <HypothesisEditor onSubmit={(h) => create.mutate(h)} />
    </div>
  );
}
