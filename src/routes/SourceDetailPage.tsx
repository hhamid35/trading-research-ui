import { useParams } from "react-router-dom";
import { useSource } from "../api/hooks";
import Card from "../components/common/Card";

export default function SourceDetailPage() {
  const { sourceId } = useParams();
  const { data, isLoading } = useSource(sourceId ?? "");

  const s: any = data;

  return (
    <div>
      <Card title="Source detail">
        {isLoading ? "Loading..." : null}
        {s ? (
          <div style={{ display: "grid", gap: 6 }}>
            <div><b>Filename:</b> {s.filename}</div>
            <div><b>Path:</b> {s.path}</div>
            <div><b>Type:</b> {s.content_type}</div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
