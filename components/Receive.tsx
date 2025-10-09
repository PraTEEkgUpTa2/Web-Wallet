import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, Check, QrCode } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { toast } from "sonner";
import { useWalletKey } from "@/lib/WalletContext";

interface ReceiveProps{
    modal: (val: boolean) => void,
    selected: number
}

export default function Receive({modal,selected}: ReceiveProps) {
  
  
  const [copied, setCopied] = useState(false);

  const {accounts} = useWalletKey();
  const account = accounts[selected];
 

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(account.publicKey.toBase58());
    setCopied(true);
    toast("Address copied!",
    );
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background w-full">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => modal(false)}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Receive SOL</h1>
        </div>
      </header>

      <main className="container max-w-2xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 ml-70">
        <div className="space-y-6">
          {/* QR Code Card */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle>Scan QR Code</CardTitle>
              <CardDescription>
                Others can scan this code to send you SOL
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              {/* QR Code Placeholder */}
              <div className="flex h-64 w-64 items-center justify-center rounded-lg border-2 border-dashed bg-muted">
                
                <QRCodeCanvas
                value={account.publicKey.toBase58()}
                size={180} // size of QR
                bgColor="#ffffff"
                fgColor="#000000"
                level="H"
                includeMargin={true}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                QR code will be generated from your wallet address
              </p>
            </CardContent>
          </Card>

          {/* Wallet Address Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Wallet Address</CardTitle>
              <CardDescription>
                Share this address to receive SOL from others
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Address Display */}
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="break-all font-mono text-sm">
                  {account.publicKey.toBase58()}
                </p>
              </div>

              {/* Copy Button */}
              <Button
                onClick={handleCopyAddress}
                className="w-full"
                variant={copied ? "secondary" : "default"}
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Address
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Security Notice */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="space-y-2 text-sm">
                <h3 className="font-semibold">Security Tips</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Only share your address through secure channels</li>
                  <li>• Verify the sender before expecting a transaction</li>
                  <li>• Never share your private key or seed phrase</li>
                  <li>• Double-check transaction details in your wallet</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}