import { useProviders } from "../api/hooks";
import Card from "../components/common/Card";

export default function SettingsPage() {
  const { data } = useProviders();
  return (
    <div className="grid gap-6">
      <Card title="Settings (local)">
        <pre className="rounded-lg border bg-muted/40 p-3 text-xs">{JSON.stringify(data ?? [], null, 2)}</pre>
        <div className="mt-2 text-xs text-muted-foreground">
          Provider configuration is driven by the backend. Use env vars to enable models.
        </div>
      </Card>
    </div>
  );
}
