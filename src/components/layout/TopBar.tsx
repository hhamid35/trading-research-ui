import { useProviders } from "../../api/hooks";

export default function TopBar() {
  const { data } = useProviders();
  const ready = Array.isArray(data) ? data.filter((p: any) => p.status === "READY").length : 0;

  return (
    <header className="flex h-14 items-center justify-between border-b bg-background/80 px-6 backdrop-blur">
      <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Local-first</div>
      <div className="text-xs text-muted-foreground">Providers ready: {ready}</div>
    </header>
  );
}
