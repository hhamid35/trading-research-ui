import { Link } from "react-router-dom";
import { useStrategies } from "../api/hooks";
import Card from "../components/common/Card";

export default function StrategiesPage() {
  const { data, isLoading } = useStrategies();
  return (
    <Card title="Strategies">
      {isLoading ? "Loading..." : null}
      <ul className="mt-3 space-y-2 text-sm">
        {Array.isArray(data) &&
          data.map((s: any) => (
            <li key={s.id} className="rounded-lg border px-3 py-2">
              <Link to={`/strategies/${s.id}`} className="font-medium text-primary">
                {s.name}
              </Link>
              <span className="ml-2 text-xs text-muted-foreground">({s.readiness})</span>
            </li>
          ))}
      </ul>
    </Card>
  );
}
