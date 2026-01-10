import { useParams } from "react-router-dom";
import { useStrategy } from "../api/hooks";
import Card from "../components/common/Card";
import { Button } from "../components/ui/button";

export default function StrategyDetailPage() {
  const { strategyId } = useParams();
  const { data, isLoading } = useStrategy(strategyId ?? "");

  const s: any = data;

  return (
    <div className="grid gap-6">
      <Card title="Strategy detail">
        {isLoading ? "Loading..." : null}
        {s ? (
          <div className="grid gap-3 text-sm">
            <div><b>Name:</b> {s.name}</div>
            <div><b>Readiness:</b> {s.readiness}</div>
            <div><b>Version:</b> {s.version}</div>
            <div><b>Package path:</b> {s.package_path}</div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" disabled>Approve shadow</Button>
              <Button variant="secondary" disabled>Approve paper</Button>
              <Button variant="secondary" disabled>Approve live</Button>
            </div>
            <div className="text-xs text-muted-foreground">Approval gates enforced server-side.</div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
