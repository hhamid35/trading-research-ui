import { Outlet } from "react-router-dom";
import LeftNav from "./LeftNav";
import TopBar from "./TopBar";

export default function AppShell() {
  return (
    <div className="grid h-screen grid-cols-[240px_1fr] bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50">
      <LeftNav />
      <div className="grid h-full grid-rows-[56px_1fr]">
        <TopBar />
        <main className="overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
