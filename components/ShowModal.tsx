"use client"

import { Copy } from 'lucide-react';
import React, {  useState } from 'react'
import { Button } from './ui/button';
import { toast } from 'sonner';

interface ShowModalProps {
    mnemonic: string[];
    onClose: () => void
}

const ShowModal = ({mnemonic,onClose}: ShowModalProps) => {

    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(mnemonic.join(" "));
        setCopied(true);
        toast.success("Mnemonic Copied Successfully!!")

    }
  return (
    <div className="flex flex-col w-full items-center justify-center"
    onClick={() => handleCopy()}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 justify-center w-full items-center mx-auto my-8">
            {mnemonic.map((word,idx) => (
                 <p
                    key={idx}
                    className="md:text-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 rounded-lg p-4"
                  >
                    {word}
                  </p>
            ))}
            <div className="text-sm md:text-base text-primary/50 flex w-full gap-2 items-center group-hover:text-primary/80 transition-all duration-300">
                <Copy className="size-4" /> Click Anywhere To Copy
            </div>

            <Button onClick={onClose}>Continue</Button>
            
        </div>
    </div>
  )
}

export default ShowModal