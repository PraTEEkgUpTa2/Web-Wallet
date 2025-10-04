import React, { useState } from 'react'
import CryptoJS from 'crypto-js';
import { useWallet } from '@/lib/WalletContext';
import { toast } from 'sonner';
import { Input } from './ui/input';

const Login = () => {

    const [password,setPassword] = useState("");
    const { setWalletConnected, decryptedSeed, addAccount } = useWallet();

    const handleUnlock = () => {
      const encrypted = localStorage.getItem("encryptedMnemonic")
      if(!encrypted) return;

      try {
        const decrypt = CryptoJS.AES.decrypt(encrypted, password);
        const seedHex = decrypt.toString(CryptoJS.enc.Utf8);

        if(!seedHex) toast.error("Wrong Passord");

        const seedBuffer = Buffer.from(seedHex, 'hex');

        (decryptedSeed as any) = seedBuffer;

        addAccount();

        setWalletConnected(true);
      } catch (error) {
        toast.error("Wrong Password")
      }
    }
  return (
    <div>
    <div className="flex flex-col gap-4 w-full max-w-md mx-auto my-16">
            <h2 className="text-2xl font-bold text-center">Set a Password</h2>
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