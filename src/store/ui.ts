import { create } from "zustand";

type UIState = {
  pinnedHypothesisId?: string;
  pinnedManifestId?: string;
  pinnedRunId?: string;

  pinHypothesis: (id?: string) => void;
  pinManifest: (id?: string) => void;
  pinRun: (id?: string) => void;
};

export const useUIStore = create<UIState>((set) => ({
  pinnedHypothesisId: undefined,
  pinnedManifestId: undefined,
  pinnedRunId: undefined,
  pinHypothesis: (id) => set({ pinnedHypothesisId: id }),
  pinManifest: (id) => set({ pinnedManifestId: id }),
  pinRun: (id) => set({ pinnedRunId: id }),
}));
