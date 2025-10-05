import React, { useState } from 'react'
import { toast } from 'sonner';
import CryptoJS from "crypto-js";
import { Input } from './ui/input';

interface PasswordPageProps {
    mnemonic: string[];
    onPasswordSet: (encrypted: string) => void;
}

const PasswordPage = ({mnemonic,onPasswordSet} : PasswordPageProps) => {

    const [password,setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSetPassword = () => {
        if(!password || password !== confirmPassword){
            toast.error("Password do not match");
            return;
        }

        try {
            const encrypted = CryptoJS.AES.encrypt(mnemonic.join(" "), password).toString();
            console.log(mnemonic.join(" "));
    
            onPasswordSet(encrypted);
            console.log("hello");
        } catch (error) {
            toast.error("Passord failed to creating")
        }
        
        

    }
  return (
    <div>
        <div className="flex flex-col gap-4 w-full max-w-md mx-auto my-16">
            <h2 className="text-2xl font-bold text-center">Set a Password</h2>
            <Input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            <button 
                className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
                onClick={handleSetPassword}
            >
                Unlock Wallet
            </button>
             <p>
        ⚠️ This password is only for unlocking the wallet on this device.
      </p>
        </div>
    </div>
  )
}

export default PasswordPage