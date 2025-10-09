"use client"

import Dashboard from "@/components/Dashboard";
import LandingPage from "@/components/LandingPage";
import Login from "@/components/Login";
import { useWalletKey } from "@/lib/WalletContext";
import { ConnectionProvider } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";

export default function Home() {

  const { walletConnected } = useWalletKey();
  const [hasWallet, setHasWallet] = useState<boolean|null>(null);

  useEffect(() => {

    const checkWallet = () => {
    const walletExist = !!localStorage.getItem("encryptedMnemonicSeed");
    setHasWallet(walletExist);
  };

  checkWallet();
  window.addEventListener("walletCreated", checkWallet);
  return () => window.removeEventListener("walletCreated", checkWallet);
  },[])
  

  if(!hasWallet){
    return <LandingPage />
  }

  if(!walletConnected){
    return <Login />
  }
  return (
    
     <>
      
      <Dashboard />
      
      </>
  );
}
