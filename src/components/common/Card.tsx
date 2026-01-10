import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function CardShell({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <Card>
      {title ? (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      ) : null}
      <CardContent className={title ? "" : "pt-6"}>{children}</CardContent>
    </Card>
  );
}
