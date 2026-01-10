import { useParams } from "react-router-dom";
import { useSource } from "../api/hooks";
import Card from "../components/common/Card";

export default function SourceDetailPage() {
  const { sourceId } = useParams();
  const { data, isLoading } = useSource(sourceId ?? "");

  const s: any = data;

  return (
    <div className="grid gap-6">
      <Card title="Source detail">
        {isLoading ? "Loading..." : null}
        {s ? (
          <div className="grid gap-2 text-sm">
            <div><b>Title:</b> {s.title}</div>
            <div><b>Kind:</b> {s.kind}</div>
            <div><b>Filename:</b> {s.filename || "-"}</div>
            <div><b>URI:</b> {s.uri || "-"}</div>
            <div><b>Storage path:</b> {s.storage_path || "-"}</div>
            <div><b>Type:</b> {s.content_type}</div>
            <div><b>Notes:</b> {s.notes || "-"}</div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
