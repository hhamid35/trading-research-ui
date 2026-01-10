import { Link } from "react-router-dom";
import { useCreateHypothesis, useHypotheses } from "../api/hooks";
import Card from "../components/common/Card";
import HypothesisEditor from "../components/editors/HypothesisEditor";

export default function HypothesesPage() {
  const { data, isLoading, error } = useHypotheses();
  const create = useCreateHypothesis();

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <Card title="Hypotheses">
        {isLoading ? "Loading..." : null}
        {error ? <div className="text-sm text-destructive">{String(error)}</div> : null}
        <ul className="mt-3 space-y-2">
          {Array.isArray(data) &&
            data.map((h: any) => (
              <li key={h.id} className="rounded-lg border px-3 py-2 text-sm">
                <Link to={`/hypotheses/${h.id}`} className="font-medium text-primary">
                  {h.name}
                </Link>
                <span className="ml-2 text-xs text-muted-foreground">({h.status})</span>
              </li>
            ))}
        </ul>
      </Card>

      <HypothesisEditor onSubmit={(h) => create.mutate(h)} />
    </div>
  );
}
