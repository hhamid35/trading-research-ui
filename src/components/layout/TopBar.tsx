import { useProviders } from "../../api/hooks";

export default function TopBar() {
  const { data } = useProviders();
  const ready = Array.isArray(data) ? data.filter((p: any) => p.status === "READY").length : 0;

  return (
    <div style={{ borderBottom: "1px solid #e5e5e5", display: "flex", alignItems: "center", padding: "0 16px", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 600 }}>Local-first</div>
      <div style={{ fontSize: 12, color: "#444" }}>Providers ready: {ready}</div>
    </div>
  );
}
