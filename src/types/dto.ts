export type UUID = string;

export type SourceOut = {
  id: UUID;
  kind: string;
  title: string;
  filename: string;
  uri: string;
  content_type: string;
  checksum_sha256: string;
  bytes: number;
  storage_path: string;
  tags: string[];
  metadata: Record<string, unknown>;
  created_at: string;
  created_by: string;
  notes?: string | null;
};

export type SourceCreate = {
  kind?: string;
  title?: string;
  filename?: string;
  uri?: string;
  content?: string | null;
  content_type?: string;
  notes?: string | null;
  tags?: string[];
  metadata?: Record<string, unknown>;
};

export type HypothesisOut = {
  id: UUID;
  name: string;
  status: string;
  mechanism: string;
  falsifiable_prediction: string;
  null_hypothesis: string;
  decision_timing: string;
  horizons_ms: number[];
  primary_metrics: string[];
  acceptance_criteria: Record<string, unknown>[];
  tradability_constraints: string;
  failure_modes: string[];
  tags: string[];
  created_at: string;
  created_by: string;
  approved_at?: string | null;
  approved_by?: string | null;
};

export type HypothesisCreate = {
  name: string;
  mechanism: string;
  falsifiable_prediction: string;
  null_hypothesis?: string;
  decision_timing?: string;
  horizons_ms?: number[];
  primary_metrics?: string[];
  acceptance_criteria?: Record<string, unknown>[];
  tradability_constraints?: string;
  failure_modes?: string[];
  tags?: string[];
};

export type ManifestOut = {
  id: UUID;
  hypothesis_id: UUID;
  name: string;
  manifest_json: Record<string, unknown>;
  locked: boolean;
  lock_reason?: string | null;
  created_at: string;
  created_by: string;
  locked_at?: string | null;
  locked_by?: string | null;
};

export type RunOut = {
  id: UUID;
  hypothesis_id: UUID;
  manifest_id: UUID;
  status: string;
  started_at?: string | null;
  ended_at?: string | null;
  summary_metrics: Record<string, unknown>;
  warnings: string[];
  artifacts_dir: string;
};

export type StrategyOut = {
  id: UUID;
  name: string;
  run_id: UUID;
  manifest_id: UUID;
  hypothesis_id: UUID;
  version: string;
  readiness: string;
  parameters: Record<string, unknown>;
  monitoring_spec: Record<string, unknown>;
  package_path: string;
  created_at: string;
  created_by: string;
  approved_at?: string | null;
  approved_by?: string | null;
};

export type LiveInstanceOut = {
  id: UUID;
  strategy_id: UUID;
  mode: string;
  status: string;
  created_at: string;
  stopped_at?: string | null;
  stats: Record<string, unknown>;
};

export type ProviderOut = {
  name: string;
  status: string;
  capabilities: Record<string, unknown>;
};

export type ChatSessionOut = {
  id: UUID;
  title: string;
  status: string;
  summary: string;
  tags: string[];
  metadata: Record<string, unknown>;
  created_at: string;
  created_by: string;
  updated_at?: string | null;
  last_message_at?: string | null;
};

export type ChatSessionCreate = {
  title?: string;
  summary?: string;
  tags?: string[];
  metadata?: Record<string, unknown>;
  created_by?: string;
};

export type ChatMessageOut = {
  id: UUID;
  session_id: UUID;
  role: string;
  content: string;
  attachments: Record<string, unknown>[];
  model: string;
  created_at: string;
};

export type ChatMessageCreate = {
  content: string;
  attachments?: Record<string, unknown>[];
  role?: string;
};

export type DashboardStats = {
  sources_count: number;
  hypotheses_count: number;
  manifests_count: number;
  runs_count: number;
  strategies_count: number;
  live_instances_count: number;
  recent_runs: RunOut[];
};
