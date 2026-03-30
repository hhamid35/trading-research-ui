import { Link } from "react-router-dom";
import { useDashboardStats } from "../api/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

const statCards = [
  { key: "sources_count", label: "Sources", href: "/sources" },
  { key: "hypotheses_count", label: "Hypotheses", href: "/hypotheses" },
  { key: "manifests_count", label: "Experiments", href: "/experiments" },
  { key: "runs_count", label: "Runs", href: "/runs" },
  { key: "strategies_count", label: "Strategies", href: "/strategies" },
  { key: "live_instances_count", label: "Live Instances", href: "/live" },
] as const;

export default function DashboardPage() {
  const { data, isLoading, error } = useDashboardStats();

  if (isLoading) {
    return <div className="text-muted-foreground">Loading dashboard...</div>;
  }
  if (error) {
    return <div className="text-destructive">Failed to load dashboard stats.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl font-bold tracking-tight">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {statCards.map(({ key, label, href }) => (
          <Link key={key} to={href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {data?.[key] ?? 0}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Runs</CardTitle>
        </CardHeader>
        <CardContent>
          {!data?.recent_runs?.length ? (
            <p className="text-sm text-muted-foreground">No runs yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-2 pr-4 font-medium">ID</th>
                    <th className="pb-2 pr-4 font-medium">Status</th>
                    <th className="pb-2 pr-4 font-medium">Started</th>
                    <th className="pb-2 font-medium">Warnings</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent_runs.map((run) => (
                    <tr key={run.id} className="border-b last:border-0">
                      <td className="py-2 pr-4">
                        <Link
                          to={`/runs/${run.id}`}
                          className="font-mono text-xs text-primary underline-offset-4 hover:underline"
                        >
                          {run.id.slice(0, 8)}
                        </Link>
                      </td>
                      <td className="py-2 pr-4">
                        <Badge
                          variant={
                            run.status === "SUCCEEDED"
                              ? "default"
                              : run.status === "FAILED"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {run.status}
                        </Badge>
                      </td>
                      <td className="py-2 pr-4 text-muted-foreground">
                        {run.started_at
                          ? new Date(run.started_at).toLocaleString()
                          : "—"}
                      </td>
                      <td className="py-2 text-muted-foreground">
                        {run.warnings.length || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
