"use client"

import { createContext, useContext, useState, ReactNode} from 'react'
import nacl from 'tweetnacl';
import {Keypair} from '@solana/web3.js'
import { derivePath } from 'ed25519-hd-key';
import bs58 from 'bs58'

interface WalletContextType {
    decryptedSeed?: Buffer,
    accounts: Keypair[],
    secretKeys: string[],
    addAccount: () => void,
    walletConnected: boolean,
    setWalletConnected: (val: boolean) => void
}

const WalletContext = createContext<WalletContextType|undefined>(undefined);

export const WalletProvider = ({children}: {children: ReactNode}) => {
    const [accounts,setAccounts] = useState<Keypair[]>([]);
    const [secretKeys, setSecretKeys] = useState<string[]>([]);
    const [decryptedSeed, setDecryptedSeed] = useState<Buffer>();
    const [walletConnected, setWalletConnected] = useState(false);

    const addAccount = () => {
        if(!decryptedSeed) return;
        const index = accounts.length;
        const path = `m/44'/501'/${index}/0'`;
        const derivedSeed = derivePath(path, decryptedSeed.toString('hex')).key;
        const {secretKey} = nacl.sign.keyPair.fromSeed(derivedSeed);
        setSecretKeys([...secretKeys, bs58.encode(secretKey)]);
        setAccounts([...accounts, Keypair.fromSecretKey(secretKey)])

    }

    return (
        <WalletContext.Provider value={{decryptedSeed, accounts, addAccount, walletConnected, setWalletConnected, secretKeys}}>
            {children}
        </WalletContext.Provider>
    )
}


export const useWallet = () =>{
    const context = useContext(WalletContext);
    if (!context) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
    return context;
}