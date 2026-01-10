import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, wsUrl } from "../api/client";
import { useChatMessages, useChatSessions, useSources, useUploadSource } from "../api/hooks";
import type { ChatMessageOut, ChatSessionOut, SourceOut } from "../types/dto";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";
import { Separator } from "../components/ui/separator";
import { Textarea } from "../components/ui/textarea";

function findMessageIndex(messages: ChatMessageOut[], id: string) {
  return messages.findIndex((m) => m.id === id);
}

export default function ChatPage() {
  const { data: sessionsData, refetch: refetchSessions } = useChatSessions();
  const { data: sourcesData } = useSources();
  const uploadSource = useUploadSource();
  const navigate = useNavigate();

  const sessions = (sessionsData as ChatSessionOut[]) ?? [];
  const sources = (sourcesData as SourceOut[]) ?? [];

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageOut[]>([]);
  const [prompt, setPrompt] = useState("");
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  const { data: initialMessages } = useChatMessages(activeSessionId ?? "");

  const wsRef = useRef<WebSocket | null>(null);
  const sessionRef = useRef<string | null>(null);

  useEffect(() => {
    if (!activeSessionId && sessions.length) {
      setActiveSessionId(sessions[0].id);
    }
  }, [sessions, activeSessionId]);

  useEffect(() => {
    if (!activeSessionId || !initialMessages) return;
    const incoming = initialMessages as ChatMessageOut[];
    if (sessionRef.current !== activeSessionId) {
      sessionRef.current = activeSessionId;
      setMessages(incoming);
      return;
    }
    setMessages((prev) => {
      if (!prev.length) return incoming;
      const merged = new Map<string, ChatMessageOut>();
      for (const msg of prev) {
        merged.set(msg.id, msg);
      }
      for (const msg of incoming) {
        if (!merged.has(msg.id)) {
          merged.set(msg.id, msg);
        }
      }
      return Array.from(merged.values());
    });
  }, [initialMessages, activeSessionId]);

  useEffect(() => {
    if (!activeSessionId) return;
    const ws = new WebSocket(wsUrl(`/api/chats/ws/sessions/${activeSessionId}`));
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const payload = JSON.parse(event.data);
      if (payload.type === "message_created") {
        const message = payload.message as ChatMessageOut;
        setMessages((prev) => (findMessageIndex(prev, message.id) >= 0 ? prev : [...prev, message]));
      }
      if (payload.type === "assistant_delta") {
        const id = payload.message_id as string;
        const delta = payload.delta as string;
        setMessages((prev) => {
          const idx = findMessageIndex(prev, id);
          if (idx < 0) {
            return [
              ...prev,
              {
                id,
                session_id: activeSessionId ?? "",
                role: "ASSISTANT",
                content: delta,
                attachments: [],
                model: "",
                created_at: new Date().toISOString(),
              },
            ];
          }
          const updated = [...prev];
          updated[idx] = { ...updated[idx], content: (updated[idx].content ?? "") + delta };
          return updated;
        });
      }
      if (payload.type === "assistant_done") {
        const message = payload.message as ChatMessageOut;
        setMessages((prev) => {
          const idx = findMessageIndex(prev, message.id);
          if (idx < 0) return [...prev, message];
          const updated = [...prev];
          updated[idx] = message;
          return updated;
        });
      }
      if (payload.type === "error") {
        setStatus(payload.message ?? "Unexpected error.");
      }
    };

    ws.onclose = () => {
      wsRef.current = null;
    };

    return () => {
      ws.close();
    };
  }, [activeSessionId]);

  const attachedLabels = useMemo(() => {
    return selectedSources
      .map((id) => sources.find((s) => s.id === id))
      .filter(Boolean)
      .map((s) => s?.title || s?.filename || s?.uri || "Source");
  }, [selectedSources, sources]);

  const handleSend = async () => {
    if (!prompt.trim()) return;
    setStatus(null);

    let sessionId = activeSessionId;
    if (!sessionId) {
      const created = await api.createChatSession({
        title: prompt.slice(0, 48) || "New chat",
      });
      sessionId = created.id;
      setActiveSessionId(sessionId);
      await refetchSessions();
    }

    const attachments = selectedSources.map((id) => ({ source_id: id }));
    const createdMessage = await api.createChatMessage(sessionId, {
      content: prompt.trim(),
      attachments,
      role: "USER",
    });
    setMessages((prev) => (findMessageIndex(prev, createdMessage.id) >= 0 ? prev : [...prev, createdMessage]));
    setPrompt("");
    await refetchSessions();
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)_320px]">
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Sources</div>
            <CardTitle className="font-serif text-lg">Context drawer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-border p-3">
              <div className="text-sm text-muted-foreground">Upload a paper or dataset</div>
              <Input
                type="file"
                className="max-w-[160px] cursor-pointer file:text-xs"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    uploadSource.mutate(file);
                  }
                }}
              />
            </div>
            <Button variant="outline" className="w-full" onClick={() => navigate("/sources")}>Manage sources</Button>
            <Separator />
            <ScrollArea className="h-[240px] pr-3">
              <div className="space-y-2">
                {sources.map((source) => (
                  <label key={source.id} className="flex items-start gap-3 rounded-lg border bg-background/80 p-3 text-sm">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={selectedSources.includes(source.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedSources((prev) => [...prev, source.id]);
                        } else {
                          setSelectedSources((prev) => prev.filter((id) => id !== source.id));
                        }
                      }}
                    />
                    <div>
                      <div className="font-medium">{source.title || source.filename || source.uri}</div>
                      <div className="text-xs text-muted-foreground">{source.kind}</div>
                    </div>
                  </label>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Sessions</div>
              <CardTitle className="font-serif text-lg">Active notebooks</CardTitle>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={async () => {
                const created = await api.createChatSession({ title: "New chat" });
                setActiveSessionId(created.id);
                setMessages([]);
                await refetchSessions();
              }}
            >
              New chat
            </Button>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[220px] pr-3">
              <div className="space-y-2">
                {sessions.map((session) => (
                  <button
                    key={session.id}
                    className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition ${
                      activeSessionId === session.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/40"
                    }`}
                    onClick={() => setActiveSessionId(session.id)}
                  >
                    <div className="font-medium">{session.title}</div>
                    <div className="text-xs text-muted-foreground">{session.last_message_at ? "Updated" : "New"}</div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <Card className="min-h-[680px]">
        <CardHeader>
          <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Research Chat</div>
          <CardTitle className="font-serif text-2xl">Evidence-first conversation</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <ScrollArea className="h-[420px] pr-4">
            <div className="space-y-4">
              {messages.length ? (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl border px-4 py-3 text-sm ${
                      msg.role.toLowerCase() === "assistant"
                        ? "border-accent/30 bg-secondary/60"
                        : "border-primary/20 bg-background"
                    }`}
                  >
                    <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{msg.role}</div>
                    <div className="whitespace-pre-wrap leading-relaxed text-foreground">{msg.content || "..."}</div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed px-4 py-6 text-sm text-muted-foreground">
                  Start by asking for a falsifiable hypothesis, compare two sources, or request a preregistered experiment outline.
                </div>
              )}
            </div>
          </ScrollArea>

          {status ? <div className="text-sm text-destructive">{status}</div> : null}

          <div className="flex flex-wrap gap-2">
            {attachedLabels.map((label, index) => (
              <Badge key={`${label}-${index}`} variant="secondary">
                {label}
              </Badge>
            ))}
          </div>

          <div className="rounded-2xl border bg-background p-4">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask for a hypothesis, request a preregistered experiment, or interrogate your sources..."
              className="min-h-[120px]"
            />
            <div className="mt-4 flex items-center justify-between">
              <Button variant="outline" onClick={() => setSelectedSources([])}>
                Clear attachments
              </Button>
              <Button onClick={handleSend}>Send prompt</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Studio</div>
            <CardTitle className="font-serif text-lg">Research tools</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Audio overview", hint: "Generate a narrated brief" },
              { label: "Research brief", hint: "Summaries with citations" },
              { label: "Hypothesis draft", hint: "Template for preregistration" },
              { label: "Experiment outline", hint: "Manifest-ready structure" },
              { label: "Risk review", hint: "Leakage and cost checks" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-lg border bg-background/80 px-3 py-2">
                <div>
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.hint}</div>
                </div>
                <Button variant="secondary" size="sm">Open</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Pinned context</div>
            <CardTitle className="font-serif text-lg">Session anchors</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <div>Hypothesis: connect from hypotheses tab</div>
            <div>Manifest: lock before run execution</div>
            <div>Run: pick an active run to view logs</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
