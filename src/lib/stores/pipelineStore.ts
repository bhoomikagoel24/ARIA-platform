import { create } from "zustand";
import type { ExecutionNodeStatus } from "@/types";
import { ARCHITECTURE_NODES } from "@/constants/architectureNodes";

/**
 * Real implementation (no longer a stub). Drives the Module 3D
 * "Run Pipeline" simulator: sequentially marks each real pipeline
 * stage running -> completed, so anything subscribed (diagram node
 * color, status list, progress count) updates together from one
 * source of truth.
 *
 * This is a *simulation* of timing, not a live backend connection —
 * the UI is explicit about that (see ExecutionSimulator.tsx) so it
 * doesn't imply a claim this frontend can't back up.
 */
interface PipelineState {
  nodeStatus: Record<string, ExecutionNodeStatus>;
  activeNodeId: string | null;
  isRunning: boolean;
  hasRun: boolean;
  run: () => Promise<void>;
  reset: () => void;
}

const STAGE_DURATION_MS = 550;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const usePipelineStore = create<PipelineState>((set, get) => ({
  nodeStatus: Object.fromEntries(ARCHITECTURE_NODES.map((n) => [n.id, "idle" as ExecutionNodeStatus])),
  activeNodeId: null,
  isRunning: false,
  hasRun: false,

  run: async () => {
    if (get().isRunning) return;

    set({
      isRunning: true,
      hasRun: true,
      nodeStatus: Object.fromEntries(ARCHITECTURE_NODES.map((n) => [n.id, "idle" as ExecutionNodeStatus])),
      activeNodeId: null,
    });

    for (const node of ARCHITECTURE_NODES) {
      set((state) => ({
        activeNodeId: node.id,
        nodeStatus: { ...state.nodeStatus, [node.id]: "running" },
      }));
      await sleep(STAGE_DURATION_MS);
      set((state) => ({
        nodeStatus: { ...state.nodeStatus, [node.id]: "completed" },
      }));
    }

    set({ isRunning: false, activeNodeId: null });
  },

  reset: () =>
    set({
      nodeStatus: Object.fromEntries(ARCHITECTURE_NODES.map((n) => [n.id, "idle" as ExecutionNodeStatus])),
      activeNodeId: null,
      isRunning: false,
      hasRun: false,
    }),
}));
