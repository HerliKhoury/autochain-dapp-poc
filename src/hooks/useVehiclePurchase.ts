"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  BaseError,
  ContractFunctionRevertedError,
  InsufficientFundsError,
  UserRejectedRequestError,
  encodeFunctionData,
  parseEther,
  type Hash,
  type TransactionReceipt,
} from "viem";
import {
  useAccount,
  useChainId,
  useEstimateGas,
  useGasPrice,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { readContractQueryKey } from "wagmi/query";
import { TARGET_CHAIN } from "@/config/wagmi";
import { isPlaceholderContract, vehicleNftAbi } from "@/contracts/vehicleNft";
import type { Vehicle } from "@/data/vehicles";

export type PurchaseAction = "reserve" | "purchase";

export type PurchaseStep =
  | "idle"
  | "awaiting_signature"
  | "pending"
  | "confirmed"
  | "error";

export type PurchaseErrorKind =
  | "rejected"
  | "reverted"
  | "insufficient_funds"
  | "network"
  | "unknown";

export interface PurchaseError {
  kind: PurchaseErrorKind;
  title: string;
  message: string;
}

interface UseVehiclePurchaseOptions {
  vehicle: Vehicle;
  action: PurchaseAction;
  onConfirmed?: () => void;
}

export interface UseVehiclePurchaseReturn {
  step: PurchaseStep;
  txHash: Hash | undefined;
  receipt: TransactionReceipt | undefined;
  estimatedGas: bigint | undefined;
  estimatedGasFeeWei: bigint | undefined;
  isEstimatingGas: boolean;
  isGasEstimateUnavailable: boolean;
  valueWei: bigint;
  valueEth: string;
  error: PurchaseError | null;
  canExecute: boolean;
  execute: () => Promise<void>;
  reset: () => void;
}

function classifyTransactionError(err: unknown): PurchaseError {
  if (err instanceof BaseError) {
    const rejected = err.walk((node) => node instanceof UserRejectedRequestError);
    if (rejected) {
      return {
        kind: "rejected",
        title: "Signature Rejected",
        message: "You cancelled the transaction request in your wallet. No funds were spent.",
      };
    }

    const insufficient = err.walk((node) => node instanceof InsufficientFundsError);
    if (insufficient) {
      return {
        kind: "insufficient_funds",
        title: "Insufficient Sepolia ETH",
        message: "Your connected wallet does not have enough Sepolia ETH to cover the value and gas fee.",
      };
    }

    const reverted = err.walk((node) => node instanceof ContractFunctionRevertedError);
    if (reverted) {
      return {
        kind: "reverted",
        title: "Contract Execution Reverted",
        message:
          reverted instanceof ContractFunctionRevertedError && reverted.reason
            ? `Contract reverted: ${reverted.reason}`
            : "The target contract reverted this call. Verify the vehicle contract is deployed on Sepolia.",
      };
    }

    return {
      kind: "network",
      title: "RPC / Transaction Error",
      message: err.shortMessage || "The Sepolia RPC endpoint failed to process the transaction.",
    };
  }

  if (err instanceof Error) {
    const lower = err.message.toLowerCase();
    if (err.name === "UserRejectedRequestError" || lower.includes("user rejected")) {
      return {
        kind: "rejected",
        title: "Signature Rejected",
        message: "You cancelled the transaction request in your wallet. No funds were spent.",
      };
    }
    return {
      kind: "unknown",
      title: "Transaction Failed",
      message: err.message,
    };
  }

  return {
    kind: "unknown",
    title: "Transaction Failed",
    message: "An unexpected error occurred while submitting the transaction.",
  };
}

export function useVehiclePurchase({
  vehicle,
  action,
  onConfirmed,
}: UseVehiclePurchaseOptions): UseVehiclePurchaseReturn {
  const queryClient = useQueryClient();
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { writeContractAsync } = useWriteContract();

  const [localPhase, setLocalPhase] = useState<
    "idle" | "awaiting_signature" | "submitted" | "error"
  >("idle");
  const [txHash, setTxHash] = useState<Hash | undefined>(undefined);
  const [localError, setLocalError] = useState<PurchaseError | null>(null);
  const invalidatedHashRef = useRef<Hash | undefined>(undefined);

  const functionName = action === "reserve" ? "reserveVehicle" : "purchaseVehicle";
  const valueEth =
    action === "reserve" ? vehicle.reservationDepositEth : vehicle.priceEth;
  const valueWei = useMemo(() => parseEther(valueEth), [valueEth]);
  const tokenId = BigInt(vehicle.tokenId);
  const isWrongNetwork = isConnected && chainId !== TARGET_CHAIN.id;
  const isPlaceholder = isPlaceholderContract(vehicle.contractAddress);

  const calldata = useMemo(
    () =>
      encodeFunctionData({
        abi: vehicleNftAbi,
        functionName,
        args: [tokenId],
      }),
    [functionName, tokenId]
  );

  const gasEstimateQuery = useEstimateGas({
    to: vehicle.contractAddress,
    data: calldata,
    value: valueWei,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: isConnected && !isWrongNetwork && localPhase === "idle" && !isPlaceholder,
      retry: 0,
    },
  });

  const gasPriceQuery = useGasPrice({
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: isConnected && !isWrongNetwork,
      staleTime: 15_000,
    },
  });

  const receiptQuery = useWaitForTransactionReceipt({
    hash: txHash,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: Boolean(txHash),
    },
  });

  // Invalidate cached ownerOf queries once the receipt settles on Sepolia.
  useEffect(() => {
    if (
      txHash &&
      receiptQuery.isSuccess &&
      invalidatedHashRef.current !== txHash
    ) {
      invalidatedHashRef.current = txHash;
      void queryClient.invalidateQueries({
        queryKey: readContractQueryKey({
          abi: vehicleNftAbi,
          address: vehicle.contractAddress,
          functionName: "ownerOf",
          args: [tokenId],
          chainId: TARGET_CHAIN.id,
        }),
      });
      void queryClient.invalidateQueries({
        queryKey: readContractQueryKey({
          abi: vehicleNftAbi,
          address: vehicle.contractAddress,
          functionName: "tokenURI",
          args: [tokenId],
          chainId: TARGET_CHAIN.id,
        }),
      });
      onConfirmed?.();
    }
  }, [
    onConfirmed,
    queryClient,
    receiptQuery.isSuccess,
    tokenId,
    txHash,
    vehicle.contractAddress,
  ]);

  let step: PurchaseStep = "idle";
  let error: PurchaseError | null = localError;

  if (localPhase === "awaiting_signature") {
    step = "awaiting_signature";
  } else if (localPhase === "error") {
    step = "error";
  } else if (txHash && receiptQuery.isSuccess) {
    step = "confirmed";
  } else if (txHash && receiptQuery.isError) {
    step = "error";
    error = classifyTransactionError(receiptQuery.error);
  } else if (txHash && localPhase === "submitted") {
    step = "pending";
  }

  const estimatedGasFeeWei =
    gasEstimateQuery.data && gasPriceQuery.data
      ? gasEstimateQuery.data * gasPriceQuery.data
      : undefined;

  const canExecute =
    isConnected &&
    !isWrongNetwork &&
    step !== "awaiting_signature" &&
    step !== "pending";

  const reset = useCallback(() => {
    setLocalPhase("idle");
    setTxHash(undefined);
    setLocalError(null);
    invalidatedHashRef.current = undefined;
  }, []);

  const execute = useCallback(async () => {
    if (!isConnected || isWrongNetwork) return;

    setLocalError(null);
    setTxHash(undefined);
    setLocalPhase("awaiting_signature");

    try {
      const hash = await writeContractAsync({
        abi: vehicleNftAbi,
        address: vehicle.contractAddress,
        functionName,
        args: [tokenId],
        value: valueWei,
        chainId: TARGET_CHAIN.id,
      });

      setTxHash(hash);
      setLocalPhase("submitted");
    } catch (err) {
      setLocalError(classifyTransactionError(err));
      setLocalPhase("error");
    }
  }, [
    functionName,
    isConnected,
    isWrongNetwork,
    tokenId,
    valueWei,
    vehicle.contractAddress,
    writeContractAsync,
  ]);

  return {
    step,
    txHash,
    receipt: receiptQuery.data,
    estimatedGas: gasEstimateQuery.data,
    estimatedGasFeeWei,
    isEstimatingGas: gasEstimateQuery.isLoading,
    isGasEstimateUnavailable:
      isPlaceholder || gasEstimateQuery.isError || (!gasEstimateQuery.isLoading && !gasEstimateQuery.data),
    valueWei,
    valueEth,
    error,
    canExecute,
    execute,
    reset,
  };
}
