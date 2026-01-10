import { useParams } from "react-router-dom";
import { useApproveHypothesis, useHypothesis } from "../api/hooks";
import Card from "../components/common/Card";
import { Button } from "../components/ui/button";
import { useUIStore } from "../store/ui";

export default function HypothesisDetailPage() {
  const { hypothesisId } = useParams();
  const { data, isLoading } = useHypothesis(hypothesisId ?? "");
  const approve = useApproveHypothesis(hypothesisId ?? "");
  const pin = useUIStore((s) => s.pinHypothesis);

  const h: any = data;

  return (
    <div className="grid gap-6">
      <Card title="Hypothesis detail">
        {isLoading ? "Loading..." : null}
        {h ? (
          <div className="grid gap-3 text-sm">
            <div><b>Name:</b> {h.name}</div>
            <div><b>Status:</b> {h.status}</div>
            <div>
              <b>Mechanism:</b>
              <div className="whitespace-pre-wrap text-muted-foreground">{h.mechanism}</div>
            </div>
            <div>
              <b>Prediction:</b>
              <div className="whitespace-pre-wrap text-muted-foreground">{h.falsifiable_prediction}</div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => pin(h.id)}>Pin</Button>
              <Button
                onClick={() => approve.mutate({ approved_by: "local-user" })}
                disabled={h.status === "APPROVED"}
              >
                Approve (Gate 1)
              </Button>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
