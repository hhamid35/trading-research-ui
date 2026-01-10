import { useEffect, useMemo, useRef, useState } from "react";
import { wsUrl } from "../../api/client";
import Card from "./Card";

export default function WsLogStream({ path, title }: { path: string; title: string }) {
  const [lines, setLines] = useState<any[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const url = useMemo(() => wsUrl(path), [path]);

  useEffect(() => {
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send("hi");
    };
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        setLines((prev) => [...prev.slice(-200), msg]);
      } catch {
        // ignore
      }
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [url]);

  return (
    <Card title={title}>
      <div className="max-h-64 overflow-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs">
        {lines.map((l, idx) => (
          <div key={idx} className="flex gap-2">
            <span className="text-muted-foreground">{l.ts ?? ""}</span>
            <span className={l.level === "ERROR" ? "text-destructive" : "text-foreground"}>{l.msg ?? ""}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
