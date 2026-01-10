import { useParams } from "react-router-dom";
import { useCreateRun, useLockManifest, useManifest } from "../api/hooks";
import Card from "../components/common/Card";
import { Button } from "../components/ui/button";
import { useUIStore } from "../store/ui";

export default function ManifestDetailPage() {
  const { manifestId } = useParams();
  const { data, isLoading } = useManifest(manifestId ?? "");
  const lock = useLockManifest(manifestId ?? "");
  const createRun = useCreateRun();
  const pinManifest = useUIStore((s) => s.pinManifest);

  const m: any = data;

  return (
    <div className="grid gap-6">
      <Card title="Manifest detail">
        {isLoading ? "Loading..." : null}
        {m ? (
          <div className="grid gap-3 text-sm">
            <div><b>Name:</b> {m.name}</div>
            <div><b>Locked:</b> {String(m.locked)}</div>
            <div>
              <b>Manifest JSON:</b>
              <pre className="mt-2 rounded-lg border bg-muted/40 p-3 text-xs">{JSON.stringify(m.manifest_json, null, 2)}</pre>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => pinManifest(m.id)}>Pin</Button>
              <Button
                onClick={() => lock.mutate({ locked_by: "local-user", reason: "preregistered" })}
                disabled={m.locked}
              >
                Lock (Gate 2)
              </Button>
              <Button
                onClick={() => createRun.mutate({ manifest_id: m.id })}
                disabled={!m.locked}
              >
                Run
              </Button>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
