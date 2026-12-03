"use client";

import { CheckCircle2, Database, UserCheck } from "lucide-react";
import type { VehicleOwnershipState } from "@/hooks/useVehicleOwnership";
import { shortenAddress } from "@/lib/format";

interface OwnershipBadgeProps {
  ownership: VehicleOwnershipState;
  compact?: boolean;
}

export function OwnershipBadge({ ownership, compact = false }: OwnershipBadgeProps) {
  if (ownership.isLoading) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-6 w-36 animate-pulse rounded-md bg-zinc-800/80" />
      </div>
    );
  }

  const isOnChain = ownership.source === "on-chain";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span
        title={
          isOnChain
            ? "Verified directly via Sepolia ERC-721 ownerOf(tokenId)"
            : ownership.fallbackReason ?? "Using off-chain fallback registry"
        }
        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${
          isOnChain
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
            : "border-zinc-700/80 bg-zinc-800/70 text-zinc-300"
        }`}
      >
        {isOnChain ? (
          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
        ) : (
          <Database className="h-3 w-3 text-zinc-400" />
        )}
        <span>{isOnChain ? "On-Chain" : "Fallback"}</span>
        {!compact && <span className="text-zinc-500">·</span>}
        <span className="font-mono text-zinc-200">
          {shortenAddress(ownership.ownerAddress, 6, 4)}
        </span>
      </span>

      {ownership.isCurrentUserOwner && (
        <span className="inline-flex items-center gap-1 rounded-md border border-sky-500/40 bg-sky-500/15 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
          <UserCheck className="h-3 w-3" />
          <span>You Own This</span>
        </span>
      )}
    </div>
  );
}
