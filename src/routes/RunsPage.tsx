import { Link } from "react-router-dom";
import { useRuns } from "../api/hooks";
import Card from "../components/common/Card";

export default function RunsPage() {
  const { data, isLoading } = useRuns();
  return (
    <Card title="Runs">
      {isLoading ? "Loading..." : null}
      <ul>
        {Array.isArray(data) &&
          data.map((r: any) => (
            <li key={r.id}>
              <Link to={`/runs/${r.id}`}>{r.id}</Link> <span style={{ color: "#666" }}>({r.status})</span>
            </li>
          ))}
      </ul>
    </Card>
  );
}
