import { useProviders } from "../api/hooks";
import Card from "../components/common/Card";

export default function SettingsPage() {
  const { data } = useProviders();
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Providers">
        <pre style={{ background: "#fafafa", padding: 8, borderRadius: 8 }}>{JSON.stringify(data ?? [], null, 2)}</pre>
        <div style={{ fontSize: 12, color: "#666" }}>
          Implement provider configuration (keys, IB Gateway connection info) here next.
        </div>
      </Card>
    </div>
  );
}
