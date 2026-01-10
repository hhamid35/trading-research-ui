import { useParams } from "react-router-dom";
import Card from "../components/common/Card";
import { api } from "../api/client";
import { useLiveList } from "../api/hooks";
import { Button } from "../components/ui/button";

export default function LiveInstancePage() {
  const { instanceId } = useParams();
  const { data, isLoading } = useLiveList();

  const inst: any = Array.isArray(data) ? data.find((i: any) => i.id === instanceId) : null;

  return (
    <div className="grid gap-6">
      <Card title="Live instance">
        {isLoading ? "Loading..." : null}
        {inst ? (
          <div className="grid gap-3 text-sm">
            <div><b>Mode:</b> {inst.mode}</div>
            <div><b>Status:</b> {inst.status}</div>
            <div>
              <b>Stats:</b>
              <pre className="mt-2 rounded-lg border bg-muted/40 p-3 text-xs">{JSON.stringify(inst?.stats ?? {}, null, 2)}</pre>
            </div>
            <Button variant="destructive" onClick={() => instanceId && api.stopLive(instanceId)}>
              Stop
            </Button>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
