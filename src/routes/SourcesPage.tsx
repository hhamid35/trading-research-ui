import { Link } from "react-router-dom";
import { useSources } from "../api/hooks";
import Card from "../components/common/Card";

export default function SourcesPage() {
  const { data, isLoading, error } = useSources();

  return (
    <div>
      <Card title="Sources">
        <div style={{ color: "#666", marginBottom: 8 }}>
          Upload is available via API: POST /api/sources/upload (UI upload can be added next).
        </div>
        {isLoading ? "Loading..." : null}
        {error ? <div style={{ color: "crimson" }}>{String(error)}</div> : null}
        <ul>
          {Array.isArray(data) &&
            data.map((s: any) => (
              <li key={s.id}>
                <Link to={`/sources/${s.id}`}>{s.filename}</Link>
              </li>
            ))}
        </ul>
      </Card>
    </div>
  );
}
