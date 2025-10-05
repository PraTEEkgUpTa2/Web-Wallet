import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export function AccountBalance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-display font-bold">0.00</span>
          <span className="text-lg text-muted-foreground">ETH</span>
        </div>
        <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
          <TrendingUp className="w-3 h-3" />
          <span>≈ $0.00 USD</span>
        </div>
      </CardContent>
    </Card>
  );
}