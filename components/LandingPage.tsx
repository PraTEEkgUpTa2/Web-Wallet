"use client"

import { Button } from "@/components/ui/button";
import { generateMnemonic } from "bip39";
import { Shield } from "lucide-react";
import { useState } from "react";
import ShowModal from "./ShowModal";

const LandingPage = () => {


  const [showModal, setShowModal] = useState(false);
  const [mnemonicwords, setMnemonicWords] = useState<string[]>(Array(12).fill(""));

  const handleCreateSeedPhrase = () => {

    const mnemonic = generateMnemonic();
    const words = mnemonic.split(" ");
    setMnemonicWords(words);
    setShowModal(true);
    console.log("Create Seed Phrase clicked");
    // TODO: Implement seed phrase creation logic
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-16">
      <div className="max-w-xl w-full space-y-12">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-foreground flex items-center justify-center">
            <Shield className="w-8 h-8 text-background" strokeWidth={2} />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight text-foreground leading-tight">
            Web3 Wallet
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto font-medium leading-relaxed">
            Secure and self-custodial. Take control of your digital assets.
          </p>
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <Button 
            onClick={handleCreateSeedPhrase}
            size="lg"
            variant="secondary"
            className="text-base px-8 rounded-full"
          >
            Create Seed Phrase
          </Button>
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground/60 font-medium">
          Your seed phrase is your key. Keep it safe.
        </p>

        {showModal && mnemonicwords && (<ShowModal mnemonic={mnemonicwords} onClose={() => setShowModal(false)} />)}
      </div>
    </div>
  );
};

export default LandingPage;
