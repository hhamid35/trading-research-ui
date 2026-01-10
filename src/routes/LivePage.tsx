import { Link } from "react-router-dom";
import { useLiveList } from "../api/hooks";
import Card from "../components/common/Card";

export default function LivePage() {
  const { data, isLoading } = useLiveList();
  return (
    <Card title="Live instances">
      {isLoading ? "Loading..." : null}
      <ul className="mt-3 space-y-2 text-sm">
        {Array.isArray(data) &&
          data.map((i: any) => (
            <li key={i.id} className="rounded-lg border px-3 py-2">
              <Link to={`/live/${i.id}`} className="font-medium text-primary">
                {i.id}
              </Link>
              <span className="ml-2 text-xs text-muted-foreground">({i.mode}/{i.status})</span>
            </li>
          ))}
      </ul>
    </Card>
  );
}
