"use client";

import { useCallback } from "react";
import { isAddressEqual, type Address } from "viem";
import { useAccount, useReadContract } from "wagmi";
import { TARGET_CHAIN } from "@/config/wagmi";
import { isPlaceholderContract, vehicleNftAbi } from "@/contracts/vehicleNft";
import type { Vehicle } from "@/data/vehicles";

export type OwnershipSource = "on-chain" | "off-chain-fallback";

export interface VehicleOwnershipState {
  ownerAddress: Address;
  tokenUri: string;
  source: OwnershipSource;
  isLoading: boolean;
  isCurrentUserOwner: boolean;
  isPlaceholder: boolean;
  fallbackReason: string | null;
  refetch: () => Promise<void>;
}

export function useVehicleOwnership(vehicle: Vehicle): VehicleOwnershipState {
  const { address: connectedAddress, isConnected } = useAccount();
  const isPlaceholder = isPlaceholderContract(vehicle.contractAddress);
  const tokenId = BigInt(vehicle.tokenId);

  const ownerQuery = useReadContract({
    abi: vehicleNftAbi,
    address: vehicle.contractAddress,
    functionName: "ownerOf",
    args: [tokenId],
    chainId: TARGET_CHAIN.id,
    query: {
      retry: 0,
      staleTime: 60_000,
    },
  });

  const tokenUriQuery = useReadContract({
    abi: vehicleNftAbi,
    address: vehicle.contractAddress,
    functionName: "tokenURI",
    args: [tokenId],
    chainId: TARGET_CHAIN.id,
    query: {
      retry: 0,
      staleTime: 60_000,
    },
  });

  const hasLiveOwner = ownerQuery.isSuccess && Boolean(ownerQuery.data);
  const ownerAddress: Address = hasLiveOwner
    ? (ownerQuery.data as Address)
    : vehicle.mockOwner;

  const tokenUri =
    tokenUriQuery.isSuccess && tokenUriQuery.data
      ? tokenUriQuery.data
      : vehicle.mockTokenUri;

  const source: OwnershipSource = hasLiveOwner ? "on-chain" : "off-chain-fallback";

  const isCurrentUserOwner = Boolean(
    isConnected &&
      connectedAddress &&
      isAddressEqual(ownerAddress, connectedAddress)
  );

  let fallbackReason: string | null = null;
  if (!hasLiveOwner && !ownerQuery.isLoading) {
    fallbackReason = isPlaceholder
      ? "Placeholder Sepolia contract; displaying off-chain registry metadata."
      : "Sepolia contract call reverted or token is not minted; displaying fallback metadata.";
  }

  const refetch = useCallback(async () => {
    await Promise.all([ownerQuery.refetch(), tokenUriQuery.refetch()]);
  }, [ownerQuery, tokenUriQuery]);

  return {
    ownerAddress,
    tokenUri,
    source,
    isLoading: ownerQuery.isLoading || tokenUriQuery.isLoading,
    isCurrentUserOwner,
    isPlaceholder,
    fallbackReason,
    refetch,
  };
}
