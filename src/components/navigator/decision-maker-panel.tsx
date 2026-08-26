"use client";

import { useMemo, useState } from "react";
import { Users, ChevronDown } from "lucide-react";
import type { Branch } from "@/lib/types";

const GROUP_ORDER = ["reaction", "objection", "discovery-call", "other"] as const;
type Group = (typeof GROUP_ORDER)[number];

const GROUP_LABELS: Record<Group, string> = {
  reaction: "Their reaction",
  objection: "Objections",
  "discovery-call": "Closing",
  other: "Other",
};

function groupFor(branch: Branch): Group {
  if (branch.tags.includes("reaction")) return "reaction";
  if (branch.tags.includes("objection")) return "objection";
  if (branch.tags.includes("discovery-call")) return "discovery-call";
  return "other";
}

// Unlike ObjectionsPanel, picking something here is real navigation — it
// calls the same onSelect the main branch options use, so the call's actual
// position moves. This is deliberate: a real conversation with the
// owner/manager can go dozens of different ways, not just down the one
// linear path currently on screen, so these need to be reachable from
// anywhere, not just when they happen to be the current branch's "next".
export function DecisionMakerPanel({
  branches,
  currentBranchId,
  onSelect,
}: {
  branches: Branch[];
  currentBranchId: string;
  onSelect: (branch: Branch) => void;
}) {
  const [openGroup, setOpenGroup] = useState<Group | null>(null);

  const grouped = useMemo(() => {
    const map = new Map<Group, Branch[]>();
    for (const b of branches) {
      const g = groupFor(b);
      map.set(g, [...(map.get(g) ?? []), b]);
    }
    return map;
  }, [branches]);

  if (branches.length === 0) return null;

  return (
    <div className="rounded-2xl border border-indigo-500/15 bg-indigo-500/[0.03] p-4">
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-indigo-300/80">
        <Users className="h-3.5 w-3.5" />
        Where this could go
      </span>
      <p className="mt-1 text-[11px] text-white/35">Picking one moves the call there — this isn&apos;t just a reference.</p>

      <div className="mt-3 space-y-1">
        {GROUP_ORDER.filter((g) => grouped.has(g)).map((g) => {
          const items = grouped.get(g)!;
          const isOpen = openGroup === g;
          return (
            <div key={g}>
              <button
                type="button"
                onClick={() => setOpenGroup((o) => (o === g ? null : g))}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-1 py-1.5 text-left text-[11px] font-semibold uppercase tracking-wide text-white/45 transition-colors duration-150 hover:text-white/75"
              >
                <span>
                  {GROUP_LABELS[g]} <span className="text-white/25">({items.length})</span>
                </span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="mt-1 max-h-[280px] space-y-1 overflow-y-auto pr-1">
                  {items.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      disabled={b.id === currentBranchId}
                      onClick={() => onSelect(b)}
                      className="block w-full cursor-pointer rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-left text-xs font-medium text-white/75 transition-colors duration-150 hover:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {b.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
