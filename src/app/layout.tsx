import type { Metadata } from "next";
import { Web3Provider } from "@/components/Web3Provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoChain | Web3 Vehicle Marketplace",
  description:
    "Hybrid off-chain vehicle marketplace with live ERC-721 title verification and reservation escrow on Ethereum Sepolia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#07090f] text-zinc-100 selection:bg-sky-500/30 selection:text-sky-200">
        <Web3Provider>{children}</Web3Provider>
      </body>
    </html>
  );
}
