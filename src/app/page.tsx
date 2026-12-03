import { MarketplaceView } from "@/components/MarketplaceView";
import { Navbar } from "@/components/Navbar";
import { NetworkBanner } from "@/components/NetworkBanner";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.08),_transparent_50%)]">
      <Navbar />
      <NetworkBanner />
      <MarketplaceView />
      <footer className="border-t border-zinc-800/80 bg-zinc-950/70 py-6 text-xs text-zinc-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>AutoChain PoC · Ethereum Sepolia Testnet (Chain ID 11155111)</p>
          <p>Hybrid off-chain catalog with on-chain ERC-721 title verification</p>
        </div>
      </footer>
    </div>
  );
}
