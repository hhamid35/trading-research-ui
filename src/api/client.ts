const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers ?? {});
  const isForm = init?.body instanceof FormData;
  if (!isForm) {
    headers.set("Content-Type", "application/json");
  }
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers,
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`HTTP ${res.status}: ${txt}`);
  }
  return (await res.json()) as T;
}

export const api = {
  providers: () => request("/api/providers"),

  sources: () => request("/api/sources"),
  source: (id: string) => request(`/api/sources/${id}`),
  createSource: (body: any) => request("/api/sources", { method: "POST", body: JSON.stringify(body) }),
  uploadSource: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request("/api/sources/upload", { method: "POST", body: form });
  },

  hypotheses: () => request("/api/hypotheses"),
  hypothesis: (id: string) => request(`/api/hypotheses/${id}`),
  createHypothesis: (body: any) => request("/api/hypotheses", { method: "POST", body: JSON.stringify(body) }),
  approveHypothesis: (id: string, body: any) => request(`/api/hypotheses/${id}/approve`, { method: "POST", body: JSON.stringify(body) }),

  manifests: () => request("/api/manifests"),
  manifest: (id: string) => request(`/api/manifests/${id}`),
  createManifest: (body: any) => request("/api/manifests", { method: "POST", body: JSON.stringify(body) }),
  lockManifest: (id: string, body: any) => request(`/api/manifests/${id}/lock`, { method: "POST", body: JSON.stringify(body) }),

  runs: () => request("/api/runs"),
  run: (id: string) => request(`/api/runs/${id}`),
  createRun: (body: any) => request("/api/runs", { method: "POST", body: JSON.stringify(body) }),

  strategies: () => request("/api/strategies"),
  strategy: (id: string) => request(`/api/strategies/${id}`),
  createStrategy: (body: any) => request("/api/strategies", { method: "POST", body: JSON.stringify(body) }),

  liveList: () => request("/api/live"),
  startLive: (body: any) => request("/api/live/start", { method: "POST", body: JSON.stringify(body) }),
  stopLive: (id: string) => request(`/api/live/${id}/stop`, { method: "POST" }),

  chatSessions: () => request("/api/chats"),
  chatSession: (id: string) => request(`/api/chats/${id}`),
  createChatSession: (body: any) => request("/api/chats", { method: "POST", body: JSON.stringify(body) }),
  chatMessages: (id: string) => request(`/api/chats/${id}/messages`),
  createChatMessage: (id: string, body: any) => request(`/api/chats/${id}/messages`, { method: "POST", body: JSON.stringify(body) }),
};

export function wsUrl(path: string): string {
  const base = API_BASE.replace("http://", "ws://").replace("https://", "wss://");
  return `${base}${path}`;
}
