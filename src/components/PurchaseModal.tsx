"use client";

import { useEffect, useState } from "react";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import {
  AlertCircle,
  ArrowRightLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Fuel,
  Loader2,
  ShieldAlert,
  Wallet,
  X,
} from "lucide-react";
import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { TARGET_CHAIN } from "@/config/wagmi";
import { isPlaceholderContract } from "@/contracts/vehicleNft";
import type { Vehicle } from "@/data/vehicles";
import {
  useVehiclePurchase,
  type PurchaseAction,
  type PurchaseStep,
} from "@/hooks/useVehiclePurchase";
import {
  etherscanTxUrl,
  formatEthValue,
  shortenAddress,
} from "@/lib/format";

interface PurchaseModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

const STEP_LABELS: { key: Exclude<PurchaseStep, "error">; label: string; detail: string }[] = [
  {
    key: "idle",
    label: "1. Ready to Sign",
    detail: "Review calldata, ETH value, and Sepolia gas estimate.",
  },
  {
    key: "awaiting_signature",
    label: "2. Awaiting Signature",
    detail: "Confirm the transaction prompt in your connected wallet.",
  },
  {
    key: "pending",
    label: "3. Mempool Pending",
    detail: "Broadcasted to Sepolia; waiting for block inclusion.",
  },
  {
    key: "confirmed",
    label: "4. Confirmed On-Chain",
    detail: "Receipt finalized and ownerOf queries refreshed.",
  },
];

function getStepOrder(step: PurchaseStep): number {
  switch (step) {
    case "idle":
      return 0;
    case "awaiting_signature":
      return 1;
    case "pending":
      return 2;
    case "confirmed":
      return 3;
    case "error":
      return -1;
  }
}

export function PurchaseModal({ vehicle, onClose }: PurchaseModalProps) {
  useEffect(() => {
    if (!vehicle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return <PurchaseModalContent key={vehicle.id} vehicle={vehicle} onClose={onClose} />;
}

function PurchaseModalContent({
  vehicle,
  onClose,
}: {
  vehicle: Vehicle;
  onClose: () => void;
}) {
  const [action, setAction] = useState<PurchaseAction>("reserve");
  const [copiedHash, setCopiedHash] = useState(false);

  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { openConnectModal } = useConnectModal();
  const { switchChain, isPending: isSwitching } = useSwitchChain();

  const purchase = useVehiclePurchase({
    vehicle,
    action,
  });

  const isWrongNetwork = isConnected && chainId !== TARGET_CHAIN.id;
  const isPlaceholder = isPlaceholderContract(vehicle.contractAddress);
  const currentStepIndex = getStepOrder(purchase.step);
  const canSwitchAction = purchase.step === "idle" || purchase.step === "error";

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts.
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800/80 px-6 py-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-sky-400 uppercase">
              Sepolia Settlement · Token #{vehicle.tokenId}
            </p>
            <h2
              id="purchase-modal-title"
              className="mt-0.5 text-lg font-semibold text-zinc-100"
            >
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close purchase modal"
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-1">
            <button
              type="button"
              disabled={!canSwitchAction}
              onClick={() => {
                setAction("reserve");
                purchase.reset();
              }}
              className={`rounded-lg px-3 py-2 text-left transition disabled:cursor-not-allowed ${
                action === "reserve"
                  ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span className="block text-xs font-semibold">Reserve Escrow</span>
              <span className="block font-mono text-[11px] opacity-80">
                {vehicle.reservationDepositEth} ETH deposit
              </span>
            </button>
            <button
              type="button"
              disabled={!canSwitchAction}
              onClick={() => {
                setAction("purchase");
                purchase.reset();
              }}
              className={`rounded-lg px-3 py-2 text-left transition disabled:cursor-not-allowed ${
                action === "purchase"
                  ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span className="block text-xs font-semibold">Full Acquisition</span>
              <span className="block font-mono text-[11px] opacity-80">
                {vehicle.priceEth} ETH total
              </span>
            </button>
          </div>

          {isPlaceholder && (
            <div className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-xs text-zinc-400">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p>
                Catalog uses placeholder contract{" "}
                <span className="font-mono text-zinc-200">
                  {shortenAddress(vehicle.contractAddress)}
                </span>
                . Set{" "}
                <code className="rounded bg-zinc-800 px-1 py-0.5 font-mono text-[11px] text-zinc-200">
                  NEXT_PUBLIC_VEHICLE_CONTRACT_ADDRESS
                </code>{" "}
                to target your deployed Sepolia ERC-721 contract.
              </p>
            </div>
          )}

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Contract Method</span>
              <span className="font-mono text-zinc-200">
                {action === "reserve" ? "reserveVehicle" : "purchaseVehicle"}(
                {vehicle.tokenId})
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-zinc-400">Transaction Value</span>
              <span className="font-mono font-semibold text-zinc-100">
                {purchase.valueEth} ETH
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <Fuel className="h-3.5 w-3.5" />
                <span>Estimated Gas</span>
              </span>
              <span className="font-mono text-zinc-300">
                {!isConnected || isWrongNetwork
                  ? "Connect on Sepolia"
                  : purchase.isEstimatingGas
                    ? "Estimating..."
                    : purchase.estimatedGas
                      ? `${purchase.estimatedGas.toLocaleString("en-US")} units${
                          purchase.estimatedGasFeeWei
                            ? ` (~${formatEthValue(purchase.estimatedGasFeeWei, 6)} ETH)`
                            : ""
                        }`
                      : "Unavailable (placeholder / revert)"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
              Transaction Lifecycle
            </p>
            <ol className="space-y-2">
              {STEP_LABELS.map((item, idx) => {
                const isDone =
                  purchase.step === "confirmed"
                    ? idx <= 3
                    : currentStepIndex > idx;
                const isActive =
                  purchase.step !== "confirmed" && currentStepIndex === idx;

                return (
                  <li
                    key={item.key}
                    className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 transition ${
                      isActive
                        ? "border-sky-500/40 bg-sky-500/10"
                        : isDone
                          ? "border-emerald-500/30 bg-emerald-500/10"
                          : "border-zinc-800/80 bg-zinc-900/30 opacity-65"
                    }`}
                  >
                    <div className="mt-0.5">
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : isActive &&
                        (purchase.step === "awaiting_signature" ||
                          purchase.step === "pending") ? (
                        <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                      ) : (
                        <span
                          className={`block h-4 w-4 rounded-full border ${
                            isActive
                              ? "border-sky-400 bg-sky-400/20"
                              : "border-zinc-700"
                          }`}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-zinc-100">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-zinc-400">{item.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {purchase.txHash && (
            <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-zinc-300">Transaction Hash</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyHash(purchase.txHash!)}
                    className="inline-flex items-center gap-1 text-zinc-400 transition hover:text-zinc-200"
                  >
                    {copiedHash ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedHash ? "Copied" : "Copy"}</span>
                  </button>
                  <a
                    href={etherscanTxUrl(purchase.txHash)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sky-400 hover:text-sky-300"
                  >
                    <span>Sepolia Etherscan</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <p className="mt-1.5 break-all font-mono text-[11px] text-zinc-300">
                {purchase.txHash}
              </p>
              {purchase.step === "confirmed" && purchase.receipt && (
                <p className="mt-2 text-[11px] text-emerald-300">
                  Confirmed in block #{purchase.receipt.blockNumber.toString()} · Gas
                  used: {purchase.receipt.gasUsed.toString()}
                </p>
              )}
            </div>
          )}

          {purchase.step === "error" && purchase.error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div>
                  <p className="font-semibold text-rose-100">
                    {purchase.error.title}
                  </p>
                  <p className="mt-1 leading-relaxed text-rose-200/90">
                    {purchase.error.message}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            {!isConnected ? (
              <button
                type="button"
                onClick={openConnectModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400"
              >
                <Wallet className="h-4 w-4" />
                <span>Connect Wallet to Continue</span>
              </button>
            ) : isWrongNetwork ? (
              <button
                type="button"
                disabled={isSwitching}
                onClick={() => switchChain({ chainId: TARGET_CHAIN.id })}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300 disabled:opacity-60"
              >
                <ArrowRightLeft className="h-4 w-4" />
                <span>
                  {isSwitching ? "Switching Network..." : `Switch to ${TARGET_CHAIN.name}`}
                </span>
              </button>
            ) : purchase.step === "confirmed" ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
              >
                Done
              </button>
            ) : purchase.step === "error" ? (
              <>
                <button
                  type="button"
                  onClick={purchase.reset}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => void purchase.execute()}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-sky-500 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400"
                >
                  Try Again
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!purchase.canExecute}
                  onClick={() => void purchase.execute()}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {purchase.step === "awaiting_signature" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Confirm in Wallet...</span>
                    </>
                  ) : purchase.step === "pending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Waiting for Confirmation...</span>
                    </>
                  ) : (
                    <span>
                      {action === "reserve"
                        ? `Reserve for ${purchase.valueEth} ETH`
                        : `Acquire for ${purchase.valueEth} ETH`}
                    </span>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
