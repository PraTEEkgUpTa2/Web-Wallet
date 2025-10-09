"use client"

import { ReactNode, useMemo } from "react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { clusterApiUrl } from "@solana/web3.js";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";

export const WalletProviders = ({ children} : {children: ReactNode}) => {

  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);
    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={[]}>
            {children}
            </WalletProvider>
        </ConnectionProvider>
    )
}
