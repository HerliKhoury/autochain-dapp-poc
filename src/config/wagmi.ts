import { cookieStorage, createStorage, fallback, http } from "wagmi";
import { sepolia } from "wagmi/chains";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";

const customSepoliaRpc = process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL?.trim();

// Public Sepolia fallbacks keep read calls working without private RPC keys.
const sepoliaTransports = [
  ...(customSepoliaRpc ? [http(customSepoliaRpc)] : []),
  http("https://ethereum-sepolia-rpc.publicnode.com"),
  http("https://sepolia.drpc.org"),
  http("https://rpc.sepolia.org"),
  http(),
];

// WalletConnect requires a non-empty projectId at config creation time;
// EIP-6963 injected wallets still operate without a Cloud project ID.
const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim() ||
  "autochain-sepolia-poc-fallback-id";

export const wagmiConfig = getDefaultConfig({
  appName: "AutoChain",
  projectId: walletConnectProjectId,
  chains: [sepolia],
  transports: {
    [sepolia.id]: fallback(sepoliaTransports),
  },
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),
});

export const TARGET_CHAIN = sepolia;
export const SEPOLIA_ETHERSCAN_URL = "https://sepolia.etherscan.io";
