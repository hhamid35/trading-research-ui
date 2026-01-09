import Card from "../components/common/Card";
import { useUIStore } from "../store/ui";

export default function ChatPage() {
  const { pinnedHypothesisId, pinnedManifestId, pinnedRunId } = useUIStore();
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Chat (MVP placeholder)">
        <div style={{ color: "#444" }}>
          Replace this with a real chat interface and an agent tool activity feed.
        </div>
      </Card>

      <Card title="Pinned context">
        <div>Hypothesis: {pinnedHypothesisId ?? "-"}</div>
        <div>Manifest: {pinnedManifestId ?? "-"}</div>
        <div>Run: {pinnedRunId ?? "-"}</div>
      </Card>
    </div>
  );
}
