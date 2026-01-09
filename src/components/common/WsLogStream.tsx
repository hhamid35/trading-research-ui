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
      ws.send("hi"); // keepalive ping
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
      <div style={{ fontFamily: "monospace", fontSize: 12, maxHeight: 260, overflow: "auto", background: "#fafafa", padding: 8, borderRadius: 8 }}>
        {lines.map((l, idx) => (
          <div key={idx}>
            <span style={{ color: "#666" }}>{l.ts ?? ""}</span>{" "}
            <span style={{ color: l.level === "ERROR" ? "crimson" : "#111" }}>{l.msg ?? ""}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
