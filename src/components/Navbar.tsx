"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { CarFront, ShieldCheck, Wallet } from "lucide-react";
import { useAccount, useBalance } from "wagmi";
import { TARGET_CHAIN } from "@/config/wagmi";
import { useIsMounted } from "@/hooks/useIsMounted";
import { formatEthValue, shortenAddress } from "@/lib/format";

export function Navbar() {
  const isMounted = useIsMounted();
  const { address, isConnected } = useAccount();

  const { data: balance, isLoading: isBalanceLoading } = useBalance({
    address,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: isMounted && isConnected && Boolean(address),
    },
  });

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
            <CarFront className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-zinc-100">
                AutoChain
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Sepolia Testnet
              </span>
            </div>
            <p className="hidden text-xs text-zinc-400 sm:block">
              On-chain vehicle title verification &amp; escrow
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-xs text-zinc-400 md:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
            <span>ERC-721 Provenance</span>
          </div>

          {!isMounted ? (
            <div className="h-9 w-36 animate-pulse rounded-lg border border-zinc-800 bg-zinc-900" />
          ) : (
            <ConnectButton.Custom>
              {({
                account,
                chain,
                openAccountModal,
                openChainModal,
                openConnectModal,
                mounted,
              }) => {
                const ready = mounted;
                const connected = ready && account && chain;

                if (!connected) {
                  return (
                    <button
                      type="button"
                      onClick={openConnectModal}
                      className="inline-flex h-9 items-center gap-2 rounded-lg bg-sky-500 px-3.5 text-sm font-medium text-zinc-950 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                    >
                      <Wallet className="h-4 w-4" />
                      <span>Connect Wallet</span>
                    </button>
                  );
                }

                if (chain.unsupported) {
                  return (
                    <button
                      type="button"
                      onClick={openChainModal}
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3.5 text-sm font-medium text-amber-300 transition hover:bg-amber-500/25"
                    >
                      <span>Wrong Network</span>
                    </button>
                  );
                }

                return (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={openChainModal}
                      className="hidden h-9 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800 sm:inline-flex"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span>{chain.name}</span>
                    </button>

                    <button
                      type="button"
                      onClick={openAccountModal}
                      className="inline-flex h-9 items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-100 transition hover:border-zinc-700 hover:bg-zinc-800"
                    >
                      <span className="font-mono text-zinc-300">
                        {isBalanceLoading
                          ? "..."
                          : balance
                            ? `${formatEthValue(balance.value, 4)} ${balance.symbol}`
                            : account.displayBalance ?? "0 ETH"}
                      </span>
                      <span className="h-3.5 w-px bg-zinc-700" />
                      <span className="font-mono text-sky-400">
                        {shortenAddress(account.address)}
                      </span>
                    </button>
                  </div>
                );
              }}
            </ConnectButton.Custom>
          )}
        </div>
      </div>
    </header>
  );
}
