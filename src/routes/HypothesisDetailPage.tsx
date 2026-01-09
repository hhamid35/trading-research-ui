import { useParams } from "react-router-dom";
import { useApproveHypothesis, useHypothesis } from "../api/hooks";
import Card from "../components/common/Card";
import { useUIStore } from "../store/ui";

export default function HypothesisDetailPage() {
  const { hypothesisId } = useParams();
  const { data, isLoading } = useHypothesis(hypothesisId ?? "");
  const approve = useApproveHypothesis(hypothesisId ?? "");
  const pin = useUIStore((s) => s.pinHypothesis);

  const h: any = data;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card title="Hypothesis detail">
        {isLoading ? "Loading..." : null}
        {h ? (
          <div style={{ display: "grid", gap: 8 }}>
            <div><b>Name:</b> {h.name}</div>
            <div><b>Status:</b> {h.status}</div>
            <div>
              <b>Mechanism:</b>
              <div style={{ whiteSpace: "pre-wrap" }}>{h.mechanism}</div>
            </div>
            <div>
              <b>Prediction:</b>
              <div style={{ whiteSpace: "pre-wrap" }}>{h.falsifiable_prediction}</div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => pin(h.id)} style={{ padding: "8px 10px" }}>Pin</button>
              <button
                onClick={() => approve.mutate({ approved_by: "local-user" })}
                disabled={h.status === "APPROVED"}
                style={{ padding: "8px 10px" }}
              >
                Approve (Gate 1)
              </button>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
