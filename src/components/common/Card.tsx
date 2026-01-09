import React from "react";

export default function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, padding: 12, marginBottom: 12 }}>
      {title ? <div style={{ fontWeight: 700, marginBottom: 8 }}>{title}</div> : null}
      {children}
    </div>
  );
}
