import { formatEther } from "viem";
import { SEPOLIA_ETHERSCAN_URL } from "@/config/wagmi";

export function shortenAddress(address: string, prefixChars = 6, suffixChars = 4): string {
  if (address.length <= prefixChars + suffixChars + 3) {
    return address;
  }
  return `${address.slice(0, prefixChars)}...${address.slice(-suffixChars)}`;
}

export function formatEthValue(wei: bigint, maxDecimals = 5): string {
  const formatted = formatEther(wei);
  const [whole, fraction = ""] = formatted.split(".");
  if (!fraction) return whole;
  const trimmed = fraction.slice(0, maxDecimals).replace(/0+$/, "");
  return trimmed ? `${whole}.${trimmed}` : whole;
}

export function formatMileage(miles: number): string {
  return `${miles.toLocaleString("en-US")} mi`;
}

export function etherscanTxUrl(hash: string): string {
  return `${SEPOLIA_ETHERSCAN_URL}/tx/${hash}`;
}

export function etherscanAddressUrl(address: string): string {
  return `${SEPOLIA_ETHERSCAN_URL}/address/${address}`;
}

export function etherscanTokenUrl(contractAddress: string, tokenId: number): string {
  return `${SEPOLIA_ETHERSCAN_URL}/token/${contractAddress}?a=${tokenId}`;
}
