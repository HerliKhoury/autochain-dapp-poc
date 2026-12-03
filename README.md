# AutoChain

Web3 vehicle marketplace frontend prototype built with Next.js App Router, Wagmi v2, Viem, and RainbowKit targeting the Ethereum Sepolia testnet.

## Architecture Overview

AutoChain uses a hybrid off-chain and on-chain data model:

- **Off-Chain Catalog (`src/data/vehicles.ts`)**: Stores structured listing metadata (make, model, trim, VIN, mileage, pricing, specifications, and `contractAddress` / `tokenId` pointers) so search, make filtering, price tiering, and sorting run synchronously in memory without RPC round-trips.
- **On-Chain Provenance (`src/hooks/useVehicleOwnership.ts`)**: Reads live `ownerOf(tokenId)` and `tokenURI(tokenId)` state from Sepolia using Wagmi `useReadContract` and a typed `as const` ERC-721 ABI (`src/contracts/vehicleNft.ts`). When targeting a placeholder contract or an unminted token, the hook falls back cleanly to catalog registry metadata and surfaces the fallback status in the UI.
- **Wallet & Network Guard (`src/components/Navbar.tsx`, `src/components/NetworkBanner.tsx`)**: Pairs RainbowKit wallet connection with live Sepolia ETH balance (`useBalance`) and an automatic chain guard (`useAccount`, `useSwitchChain`) prompting a one-click switch whenever the connected wallet is not on Sepolia.
- **Transaction Lifecycle (`src/hooks/useVehiclePurchase.ts`, `src/components/PurchaseModal.tsx`)**: Wraps `useEstimateGas`, `useWriteContract`, and `useWaitForTransactionReceipt` into an explicit state machine (`idle`, `awaiting_signature`, `pending`, `confirmed`, `error`), distinguishing user wallet rejections (`UserRejectedRequestError`) from contract reverts and invalidating cached `ownerOf` queries upon confirmation.

## Tech Stack

- Next.js 16 (App Router) & React 19
- TypeScript (strict mode)
- Tailwind CSS v4
- Wagmi v2 & Viem v2
- RainbowKit v2 & TanStack Query v5

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optionally copy `.env.example` to `.env.local` if you want to provide a WalletConnect Project ID, a dedicated Sepolia RPC endpoint, or a deployed ERC-721 contract address:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Sepolia Testnet Notes

- **Out-of-the-Box RPC**: `src/config/wagmi.ts` configures public Sepolia RPC fallbacks via Viem `fallback()`, so catalog reads work without private API keys. For heavy testing, set `NEXT_PUBLIC_SEPOLIA_RPC_URL` in `.env.local`.
- **Placeholder Contract Behavior**: By default, vehicles point to a placeholder Sepolia address (`0x000000000000000000000000000000000000a070`). `useReadContract` attempts live reads and gracefully falls back to off-chain metadata when the call returns empty data or reverts.
- **Contract Interface**: To test live mint/reserve/purchase flows on Sepolia, deploy an ERC-721 contract implementing `reserveVehicle(uint256 tokenId)` and `purchaseVehicle(uint256 tokenId)` (payable) and set `NEXT_PUBLIC_VEHICLE_CONTRACT_ADDRESS` in `.env.local`.
