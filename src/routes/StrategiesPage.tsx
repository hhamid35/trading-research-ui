import { Link } from "react-router-dom";
import { useStrategies } from "../api/hooks";
import Card from "../components/common/Card";

export default function StrategiesPage() {
  const { data, isLoading } = useStrategies();
  return (
    <Card title="Strategies">
      {isLoading ? "Loading..." : null}
      <ul>
        {Array.isArray(data) &&
          data.map((s: any) => (
            <li key={s.id}>
              <Link to={`/strategies/${s.id}`}>{s.name}</Link> <span style={{ color: "#666" }}>({s.readiness})</span>
            </li>
          ))}
      </ul>
    </Card>
  );
}
