import { useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Send, Wallet } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RefreshCw } from "lucide-react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useWalletKey } from "@/lib/WalletContext";
import { LAMPORTS_PER_SOL, PublicKey, sendAndConfirmRawTransaction, SystemProgram, Transaction } from "@solana/web3.js";

interface TransferProps{
    modal: (val: boolean) =>  void,
    selected: number,
    balance: number
}

const transferSchema = z.object({
  recipientAddress: z
    .string()
    .trim()
    .min(32, { message: "Public key must be at least 32 characters" })
    .max(44, { message: "Public key must not exceed 44 characters" }),
  amount: z
    .string()
    .trim()
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Amount must be greater than 0",
    })
    .refine((val) => Number(val) <= 1000000, {
      message: "Amount must not exceed 1,000,000 SOL",
    }),
});

type TransferFormValues = z.infer<typeof transferSchema>;

const Transfer = ({modal,selected, balance}: TransferProps) => {

  const [isProcessing, setIsProcessing] = useState(false);
  const {connection} = useConnection();
  const {accounts} = useWalletKey();

  const account = accounts[selected]

  const form = useForm<TransferFormValues>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      recipientAddress: "",
      amount: "",
    },
  });

  const onSubmit = async (data: TransferFormValues) => {
    setIsProcessing(true);

    try {
        let amount = data.amount;
        
        // Simulate transfer process
        const transaction = new Transaction().add(SystemProgram.transfer({
            fromPubkey: account.publicKey,
            toPubkey: new PublicKey(data.recipientAddress),
            lamports: Number(amount) * LAMPORTS_PER_SOL
        }));
    
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
        transaction.feePayer = account.publicKey;

        transaction.sign(account);

        const signature = await connection.sendRawTransaction(transaction.serialize());

        await connection.confirmTransaction(signature, "confirmed");


        toast.success(`${data.amount} SOL sent to ${data.recipientAddress.slice(0, 8)}...${data.recipientAddress.slice(-8)}`)
        modal(false);
        return signature;
    } catch (error) {
        toast.error("Transfer Failed");
        throw error;
    }
  };

  return (
    <div className="min-h-screen bg-background w-full">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => modal(false)}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Send className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-display font-semibold">Transfer SOL</h1>
              <p className="text-xs text-muted-foreground">Send SOL to any address</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-2xl p-4 sm:p-6 lg:p-8">
        <div className="space-y-6">
          {/* Account Info Card */}
          <Card className="border-primary/20">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Available Balance</p>
                <p className="text-2xl font-display font-bold">{balance.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>

          {/* Transfer Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>Transfer Details</CardTitle>
              <CardDescription>
                Enter the recipient's public key and the amount you want to send
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Recipient Address */}
                  <FormField
                    control={form.control}
                    name="recipientAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Recipient Address</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter public key (e.g., 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU)"
                            {...field}
                            className="font-mono text-sm"
                          />
                        </FormControl>
                        <FormDescription>
                          The Solana wallet address of the recipient
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Amount */}
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount (SOL)</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type="text"
                              placeholder="0.00"
                              {...field}
                              className="pr-12 text-lg"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                              SOL
                            </div>
                          </div>
                        </FormControl>
                        <FormDescription>
                          Amount to transfer (minimum 0.000000001 SOL)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Transaction Summary */}
                  {form.watch("amount") && !form.formState.errors.amount && (
                    <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Transfer Amount</span>
                        <span className="font-medium">{form.watch("amount")} SOL</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between">
                        <span className="font-medium">Total</span>
                        <span className="font-bold">
                          {(Number(form.watch("amount"))).toFixed(6)} SOL
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Transfer
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Security Notice */}
          <Card className="border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/20">
            <CardContent className="pt-6">
              <p className="text-sm text-amber-900 dark:text-amber-200">
                <strong>Security Notice:</strong> Always verify the recipient's address before sending. 
                Transactions on the blockchain are irreversible.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

// Missing import


export default Transfer;