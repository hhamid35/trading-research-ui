import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./client";
import type { HypothesisCreate, SourceCreate, ChatSessionCreate, ChatMessageCreate, DashboardStats } from "../types/dto";

export function useDashboardStats() {
  return useQuery<DashboardStats>({ queryKey: ["dashboard-stats"], queryFn: api.dashboardStats, refetchInterval: 5000 });
}

export function useProviders() {
  return useQuery({ queryKey: ["providers"], queryFn: api.providers });
}

export function useSources() {
  return useQuery({ queryKey: ["sources"], queryFn: api.sources });
}

export function useSource(id: string) {
  return useQuery({ queryKey: ["source", id], queryFn: () => api.source(id), enabled: !!id });
}

export function useCreateSource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: SourceCreate) => api.createSource(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sources"] }),
  });
}

export function useUploadSource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => api.uploadSource(file),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sources"] }),
  });
}

export function useHypotheses() {
  return useQuery({ queryKey: ["hypotheses"], queryFn: api.hypotheses });
}

export function useHypothesis(id: string) {
  return useQuery({ queryKey: ["hypothesis", id], queryFn: () => api.hypothesis(id), enabled: !!id });
}

export function useCreateHypothesis() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: HypothesisCreate) => api.createHypothesis(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["hypotheses"] }),
  });
}

export function useApproveHypothesis(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: any) => api.approveHypothesis(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["hypotheses"] });
      qc.invalidateQueries({ queryKey: ["hypothesis", id] });
    },
  });
}

export function useManifests() {
  return useQuery({ queryKey: ["manifests"], queryFn: api.manifests });
}

export function useManifest(id: string) {
  return useQuery({ queryKey: ["manifest", id], queryFn: () => api.manifest(id), enabled: !!id });
}

export function useCreateManifest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: any) => api.createManifest(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["manifests"] }),
  });
}

export function useLockManifest(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: any) => api.lockManifest(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["manifests"] });
      qc.invalidateQueries({ queryKey: ["manifest", id] });
    },
  });
}

export function useRuns() {
  return useQuery({ queryKey: ["runs"], queryFn: api.runs, refetchInterval: 1500 });
}

export function useRun(id: string) {
  return useQuery({ queryKey: ["run", id], queryFn: () => api.run(id), enabled: !!id, refetchInterval: 1000 });
}

export function useCreateRun() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: any) => api.createRun(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["runs"] }),
  });
}

export function useStrategies() {
  return useQuery({ queryKey: ["strategies"], queryFn: api.strategies, refetchInterval: 2000 });
}

export function useStrategy(id: string) {
  return useQuery({ queryKey: ["strategy", id], queryFn: () => api.strategy(id), enabled: !!id });
}

export function useCreateStrategy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: any) => api.createStrategy(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["strategies"] }),
  });
}

export function useLiveList() {
  return useQuery({ queryKey: ["live"], queryFn: api.liveList, refetchInterval: 1000 });
}

export function useStartLive() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: any) => api.startLive(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["live"] }),
  });
}

export function useChatSessions() {
  return useQuery({ queryKey: ["chat-sessions"], queryFn: api.chatSessions });
}

export function useChatSession(id: string) {
  return useQuery({ queryKey: ["chat-session", id], queryFn: () => api.chatSession(id), enabled: !!id });
}

export function useCreateChatSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: ChatSessionCreate) => api.createChatSession(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chat-sessions"] }),
  });
}

export function useChatMessages(sessionId: string) {
  return useQuery({ queryKey: ["chat-messages", sessionId], queryFn: () => api.chatMessages(sessionId), enabled: !!sessionId });
}

export function useCreateChatMessage(sessionId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: ChatMessageCreate) => api.createChatMessage(sessionId, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chat-messages", sessionId] }),
  });
}
