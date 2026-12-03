"use client";

import { AlertTriangle, ArrowRightLeft } from "lucide-react";
import { useAccount, useSwitchChain } from "wagmi";
import { TARGET_CHAIN } from "@/config/wagmi";
import { useIsMounted } from "@/hooks/useIsMounted";

export function NetworkBanner() {
  const isMounted = useIsMounted();
  const { isConnected, chain, chainId } = useAccount();
  const { switchChain, isPending, error } = useSwitchChain();

  if (!isMounted || !isConnected) {
    return null;
  }

  const activeChainId = chainId;
  if (activeChainId === undefined || activeChainId === TARGET_CHAIN.id) {
    return null;
  }

  const currentNetworkLabel = chain?.name ?? `Chain ID ${activeChainId}`;

  return (
    <div
      role="alert"
      className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-200 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-sm">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <span className="font-medium text-amber-100">
              Unsupported network detected ({currentNetworkLabel}).
            </span>{" "}
            <span className="text-amber-200/90">
              Switch to {TARGET_CHAIN.name} to verify vehicle ownership and sign transactions.
            </span>
            {error && (
              <p className="mt-1 text-xs text-rose-300">
                Network switch failed: {error.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={() => switchChain({ chainId: TARGET_CHAIN.id })}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ArrowRightLeft className="h-3.5 w-3.5" />
          <span>{isPending ? "Switching..." : `Switch to ${TARGET_CHAIN.name}`}</span>
        </button>
      </div>
    </div>
  );
}
