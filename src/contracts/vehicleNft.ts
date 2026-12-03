import { isAddress, type Address } from "viem";

// Typed ERC-721 + marketplace ABI (`as const` preserves Viem tuple/return inference).
export const vehicleNftAbi = [
  {
    type: "function",
    name: "name",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "string" }],
  },
  {
    type: "function",
    name: "symbol",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "string" }],
  },
  {
    type: "function",
    name: "ownerOf",
    stateMutability: "view",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "", type: "address" }],
  },
  {
    type: "function",
    name: "tokenURI",
    stateMutability: "view",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "", type: "string" }],
  },
  {
    type: "function",
    name: "balanceOf",
    stateMutability: "view",
    inputs: [{ name: "owner", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "reserveVehicle",
    stateMutability: "payable",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "purchaseVehicle",
    stateMutability: "payable",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "mintVehicle",
    stateMutability: "payable",
    inputs: [
      { name: "to", type: "address" },
      { name: "uri", type: "string" },
    ],
    outputs: [{ name: "tokenId", type: "uint256" }],
  },
] as const;

// Placeholder Sepolia registry address used when no deployed contract is configured.
export const FALLBACK_CONTRACT_ADDRESS: Address =
  "0x000000000000000000000000000000000000a070";

const envContract = process.env.NEXT_PUBLIC_VEHICLE_CONTRACT_ADDRESS?.trim();

export const CONFIGURED_VEHICLE_CONTRACT_ADDRESS: Address =
  envContract && isAddress(envContract)
    ? envContract
    : FALLBACK_CONTRACT_ADDRESS;

export function isPlaceholderContract(address: Address): boolean {
  return address.toLowerCase() === FALLBACK_CONTRACT_ADDRESS.toLowerCase();
}
