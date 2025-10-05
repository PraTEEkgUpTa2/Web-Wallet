"use client"

import Dashboard from "@/components/Dashboard";
import LandingPage from "@/components/LandingPage";
import Login from "@/components/Login";
import { useWallet } from "@/lib/WalletContext";
import { useEffect, useState } from "react";

export default function Home() {

  const { walletConnected } = useWallet();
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
    
      
      <Dashboard />
    
  );
}
