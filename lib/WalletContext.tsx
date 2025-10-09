"use client"

import { createContext, useContext, useState, ReactNode, useEffect} from 'react'
import nacl from 'tweetnacl';
import {Keypair} from '@solana/web3.js'
import { derivePath } from 'ed25519-hd-key';
import bs58 from 'bs58'

interface WalletContextType {
    setDecryptedSeed: (seed: Buffer) => void;
    accounts: Keypair[],
    secretKeys: string[],
    addAccount: () => void,
    walletConnected: boolean,
    setWalletConnected: (val: boolean) => void
}

const WalletContext = createContext<WalletContextType|undefined>(undefined);

export const WalletKeyProvider = ({children}: {children: ReactNode}) => {
    const [accounts,setAccounts] = useState<Keypair[]>([]);
    const [secretKeys, setSecretKeys] = useState<string[]>([]);
    const [decryptedSeed, setDecryptedSeed] = useState<Buffer>();
    const [walletConnected, setWalletConnected] = useState(false);

 const addAccount = () => { 
    
    if (!decryptedSeed) return; 
    const index = accounts.length; 
    const path = `m/44'/501'/${index}'/0'`; 
    const derivedSeed = derivePath(path, decryptedSeed.toString('hex')).key; 
    const { secretKey } = nacl.sign.keyPair.fromSeed(derivedSeed); 
    setSecretKeys(prev => [...prev, bs58.encode(secretKey)]); 
    setAccounts(prev => [...prev, Keypair.fromSecretKey(secretKey)]); 
    const totalIndex = (index+1).toString();
    localStorage.setItem("savedAccountIndex",totalIndex);
};
 
 useEffect(() => { 
    if (decryptedSeed) { 
        
        const savedCount = parseInt(localStorage.getItem("savedAccountIndex") || "1");
      const rebuiltAccounts: Keypair[] = [];
      const rebuiltSecrets: string[] = [];

      for (let i = 0; i < savedCount; i++) {
        const path = `m/44'/501'/${i}'/0'`;
        const derivedSeed = derivePath(path, decryptedSeed.toString("hex")).key;
        const { secretKey } = nacl.sign.keyPair.fromSeed(derivedSeed);
        rebuiltSecrets.push(bs58.encode(secretKey));
        rebuiltAccounts.push(Keypair.fromSecretKey(secretKey));
      }

      setAccounts(rebuiltAccounts);
      setSecretKeys(rebuiltSecrets);

    }
}, [decryptedSeed]);

// useEffect(() => {
//     const stored = localStorage.getItem("savedAccount");
//     if(stored) setAccounts(JSON.parse(stored));
// },[])

// useEffect(() => {
//     localStorage.setItem("savedAccount", JSON.stringify(accounts))
// }, [accounts]);

    return (
        <WalletContext.Provider value={{setDecryptedSeed, accounts, addAccount, walletConnected, setWalletConnected, secretKeys}}>
            {children}
        </WalletContext.Provider>
    )
}


export const useWalletKey = () =>{
    const context = useContext(WalletContext);
    if (!context) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
    return context;
}