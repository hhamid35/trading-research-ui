import { useParams } from "react-router-dom";
import { api } from "../api/client";
import { useLiveList } from "../api/hooks";
import Card from "../components/common/Card";
import WsLogStream from "../components/common/WsLogStream";

export default function LiveInstancePage() {
  const { instanceId } = useParams();
  const { data } = useLiveList();
  const inst = Array.isArray(data) ? data.find((x: any) => x.id === instanceId) : null;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Live instance">
        <div><b>ID:</b> {instanceId}</div>
        <div><b>Mode:</b> {inst?.mode ?? "-"}</div>
        <div><b>Status:</b> {inst?.status ?? "-"}</div>
        <div><b>Stats:</b><pre style={{ background: "#fafafa", padding: 8, borderRadius: 8 }}>{JSON.stringify(inst?.stats ?? {}, null, 2)}</pre></div>
        <button onClick={() => instanceId && api.stopLive(instanceId)} style={{ padding: "8px 10px" }}>
          Stop
        </button>
      </Card>

      {instanceId ? <WsLogStream path={`/api/live/ws/live/${instanceId}`} title="Live status (WebSocket)" /> : null}
    </div>
  );
}
