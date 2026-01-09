import { Outlet } from "react-router-dom";
import LeftNav from "./LeftNav";
import TopBar from "./TopBar";

export default function AppShell() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", height: "100vh" }}>
      <LeftNav />
      <div style={{ display: "grid", gridTemplateRows: "56px 1fr", height: "100%" }}>
        <TopBar />
        <div style={{ padding: 16, overflow: "auto" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
