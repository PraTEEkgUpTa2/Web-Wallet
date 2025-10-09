import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Eye, EyeOff, Key } from "lucide-react";
import { useState } from "react";
import {toast} from 'sonner';
import { useWalletKey } from "@/lib/WalletContext";
import { Keypair } from "@solana/web3.js";
import Airdrop from "./Airdrop";
import { ConnectionProvider } from "@solana/wallet-adapter-react";

interface AccountKeysProps{
    selected: number
}

export function AccountKeys({selected}: AccountKeysProps) {
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [showSeedPhrase, setShowSeedPhrase] = useState(false);
  const {accounts, secretKeys} = useWalletKey();

  const account = accounts[selected];
  
  const secretKey = secretKeys[selected];

  const privateKey = "••••••••••••••••••••••••••••••••";
  const seedPhrase = "•••• •••• •••• •••• •••• •••• •••• •••• •••• •••• •••• ••••";

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast("Copied to Clipboard");
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Key className="w-4 h-4" />
            Public Address
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 bg-muted p-3 rounded-md">
            <code className="text-sm font-mono truncate">{account ? account.publicKey.toBase58() : "Loading..."}</code>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => copyToClipboard(account.publicKey.toBase58(), "Public address")}
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Key className="w-4 h-4" />
            Private Key
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 bg-muted p-3 rounded-md">
            <code className="text-sm font-mono truncate">
              {showPrivateKey ? secretKey : privateKey}
            </code>
            <div className="flex gap-1 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowPrivateKey(!showPrivateKey)}
              >
                {showPrivateKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard("3a1076bf45ab87712ad64ccb3b10...", "Private key")}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Airdrop publicKey={account} />
      

      {/* <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Key className="w-4 h-4" />
            Seed Phrase
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 bg-muted p-3 rounded-md">
            <code className="text-sm font-mono truncate">
              {showSeedPhrase ? "witch collapse practice feed shame..." : seedPhrase}
            </code>
            <div className="flex gap-1 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSeedPhrase(!showSeedPhrase)}
              >
                {showSeedPhrase ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard("witch collapse practice feed shame...", "Seed phrase")}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <p className="text-xs text-destructive/80 mt-2">
            Never share your seed phrase with anyone
          </p>
        </CardContent>
      </Card> */}
    </div>
  );
}
