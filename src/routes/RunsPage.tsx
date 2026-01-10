import { Link } from "react-router-dom";
import { useRuns } from "../api/hooks";
import Card from "../components/common/Card";

export default function RunsPage() {
  const { data, isLoading } = useRuns();
  return (
    <Card title="Runs">
      {isLoading ? "Loading..." : null}
      <ul className="mt-3 space-y-2 text-sm">
        {Array.isArray(data) &&
          data.map((r: any) => (
            <li key={r.id} className="rounded-lg border px-3 py-2">
              <Link to={`/runs/${r.id}`} className="font-medium text-primary">
                {r.id}
              </Link>
              <span className="ml-2 text-xs text-muted-foreground">({r.status})</span>
            </li>
          ))}
      </ul>
    </Card>
  );
}
