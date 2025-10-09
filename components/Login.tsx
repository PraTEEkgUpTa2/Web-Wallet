"use client"

import React, { useState } from 'react'
import CryptoJS from 'crypto-js';
import { useWalletKey } from '@/lib/WalletContext';
import { toast } from 'sonner';
import { Input } from './ui/input';
import { mnemonicToSeedSync } from 'bip39';

const Login = () => {

    const [password,setPassword] = useState("");
    const { setWalletConnected, setDecryptedSeed, addAccount, accounts } = useWalletKey();

    const handleUnlock = () => {
      const encrypted = localStorage.getItem("encryptedMnemonicSeed")
      console.log(`"Encrypt": ${encrypted}`)
      if(!encrypted) return;

      try {
        const decrypt = CryptoJS.AES.decrypt(encrypted, password);
        const seedHex = decrypt.toString(CryptoJS.enc.Utf8);
        console.log(seedHex)

        if(!seedHex) toast.error("Wrong Passord");

        const seedBuffer = mnemonicToSeedSync(seedHex);

        setDecryptedSeed(seedBuffer);


        if(accounts.length === 0){
          addAccount();
        }
        

        setWalletConnected(true);
      } catch (error) {
        toast.error("Wrong Password!!")
      }
    }
  return (
    <div>
    <div className="flex flex-col gap-4 w-full max-w-md mx-auto my-16">
            <h2 className="text-2xl font-bold text-center">Enter Your Password</h2>
            <Input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button 
                className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
                onClick={handleUnlock}
            >
                Unlock Wallet
            </button>
    </div>
    </div>
  )
}

export default Login