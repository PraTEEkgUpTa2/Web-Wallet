"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useWalletKey } from "@/lib/WalletContext";
import { useConnection } from "@solana/wallet-adapter-react";
import { Keypair } from "@solana/web3.js";
import { TrendingUp } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { PythConnection, getPythProgramKeyForCluster } from "@pythnetwork/client";



interface AccountBalanceProps {
  selected: number,
  onBalanceChange: (balance: number) => void
}

export function AccountBalance({selected,onBalanceChange}: AccountBalanceProps) {

  const {accounts} = useWalletKey();

  const account = accounts[selected];


  const {connection} = useConnection();
  const pythPublicKey = getPythProgramKeyForCluster("devnet");
  const pythConnection = new PythConnection(connection, pythPublicKey);

  const [balance, setBalance] = useState<number>(0);
  const [solPrice, setSolPrice] = useState<number>(0);

  useEffect(() => {
     if (!account?.publicKey) return;
    const getBalance = async () => {
      if (account && account.publicKey) {
        const balance = await connection.getBalance(account.publicKey);
        setBalance(balance / 1e9); // Convert lamports to SOL
        onBalanceChange?.(balance/1e9);

        // const res = await fetch("https://price.jup.ag/v6/price?ids=SOL");
        // const data = await res.json();
        // setSolPrice(data.data.SOL.price);
        // console.log(data.data.SOL.price)

//         pythConnection.onPriceChange((product, price) => {
//   if (product.symbol === "Crypto") {
//     console.log(`SOL/USD: ${price.price}`);
//   }
// });

// await pythConnection.start();
      }
    };
    getBalance();
    

    return () => {
      connection.removeAccountChangeListener(
        connection.onAccountChange(account.publicKey, (info) => {
          setBalance(info.lamports/1e9);
        })
      )
      
    }
  }, [account, connection]);

  return (
    <>
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-display font-bold">{balance.toFixed(2)}</span>
          <span className="text-lg text-muted-foreground">SOL</span>
        </div>
        {/* <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
          <TrendingUp className="w-3 h-3" />
          <span>≈ {solPrice} USD</span>
        </div> */}
      </CardContent>
    </Card>
    </>
  );
}