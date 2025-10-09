import React, { useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, Copy, Eye, EyeOff, Key } from "lucide-react";
import { Input } from './ui/input';
import { clusterApiUrl, Keypair, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { useConnection } from '@solana/wallet-adapter-react';
import { toast } from 'sonner';

interface AirdropProps{
    publicKey: Keypair
}

const Airdrop = ({publicKey}: AirdropProps) => {

    const { connection } = useConnection();
    const inputRef = useRef<HTMLInputElement>(null);

    const handleAirdrop = async () => {

        const amount = parseFloat(inputRef.current?.value || "0");
        console.log(amount);
        console.log(publicKey.publicKey.toBase58())
         if (isNaN(amount) || amount <= 0) {
            toast.error("Enter a valid SOL amount");
            return;
        }
        try {
            await connection.requestAirdrop(publicKey.publicKey, amount*LAMPORTS_PER_SOL);
            // console.log(connection.confirmTransaction(rig,"finalized"));
            toast.success("Airdropped")
        } catch (err: any) {
            console.error(err);
            toast.error("Airdrop failed. Check network or balance limits.");
        }
    }

  return (
    <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Coins className="w-4 h-4" />
            Airdrop SOL
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 bg-muted p-3 rounded-md w-110">
            <Input ref={inputRef} placeholder="Enter the Amount" className="text-sm font-mono truncate">
              
            </Input>
            
              <Button
                variant="default"
                size="icon"
                onClick={handleAirdrop}
                className="w-40"
              >
              Airdrop
              </Button>
            
          </div>
          
        </CardContent>
      </Card> 
  )
}

export default Airdrop