import { Link } from "react-router-dom";
import { useLiveList } from "../api/hooks";
import Card from "../components/common/Card";

export default function LivePage() {
  const { data, isLoading } = useLiveList();
  return (
    <Card title="Live instances">
      {isLoading ? "Loading..." : null}
      <ul>
        {Array.isArray(data) &&
          data.map((i: any) => (
            <li key={i.id}>
              <Link to={`/live/${i.id}`}>{i.id}</Link> <span style={{ color: "#666" }}>({i.mode}/{i.status})</span>
            </li>
          ))}
      </ul>
    </Card>
  );
}
