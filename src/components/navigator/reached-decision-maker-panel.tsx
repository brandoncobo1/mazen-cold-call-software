"use client";

import { PhoneForwarded } from "lucide-react";
import type { Branch } from "@/lib/types";

// Real life doesn't wait for the current receptionist branch's own
// nextBranchIds to happen to include a transfer option — the receptionist
// can put you through mid-objection, mid-anything. This is always visible
// for the whole receptionist phase and, like DecisionMakerPanel, actually
// navigates (calls onSelect) instead of just showing a reference line.
export function ReachedDecisionMakerPanel({
  dmRoot,
  onSelect,
}: {
  dmRoot: Branch | null;
  onSelect: (branch: Branch) => void;
}) {
  if (!dmRoot) return null;

  return (
    <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.03] p-4">
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-400/80">
        <PhoneForwarded className="h-3.5 w-3.5" />
        Put through — any moment
      </span>
      <p className="mt-1 text-[11px] text-white/35">
        The moment the receptionist actually transfers you, tap this — it jumps straight to the decision-maker
        opening, wherever you currently are in the receptionist tree.
      </p>
      <button
        type="button"
        onClick={() => onSelect(dmRoot)}
        className="mt-3 block w-full cursor-pointer rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py-2.5 text-left text-sm font-semibold text-emerald-200 transition-colors duration-150 hover:bg-emerald-500/[0.14]"
      >
        Reached the decision-maker
      </button>
    </div>
  );
}
