import { useParams } from "react-router-dom";
import { useCreateRun, useLockManifest, useManifest } from "../api/hooks";
import Card from "../components/common/Card";
import ManifestEditor from "../components/editors/ManifestEditor";
import { useUIStore } from "../store/ui";

export default function ManifestDetailPage() {
  const { manifestId } = useParams();
  const { data, isLoading } = useManifest(manifestId ?? "");
  const lock = useLockManifest(manifestId ?? "");
  const createRun = useCreateRun();
  const pinManifest = useUIStore((s) => s.pinManifest);

  const m: any = data;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Manifest detail">
        {isLoading ? "Loading..." : null}
        {m ? (
          <div style={{ display: "grid", gap: 8 }}>
            <div><b>Name:</b> {m.name}</div>
            <div><b>Locked:</b> {String(m.locked)}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => pinManifest(m.id)} style={{ padding: "8px 10px" }}>Pin</button>
              <button onClick={() => lock.mutate({ locked_by: "local-user", reason: "preregistered" })} disabled={m.locked} style={{ padding: "8px 10px" }}>
                Lock (Gate 2)
              </button>
              <button onClick={() => createRun.mutate({ manifest_id: m.id })} disabled={!m.locked} style={{ padding: "8px 10px" }}>
                Run
              </button>
            </div>
          </div>
        ) : null}
      </Card>

      {m ? (
        <ManifestEditor
          initial={m.manifest_json}
          onSave={(json) => {
            alert("Saved locally in UI only. Add backend PUT /api/manifests/{id} next.");
            console.log(json);
          }}
        />
      ) : null}
    </div>
  );
}
