import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react";

export function QuickActions() {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="outline"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => {/* TODO: Send */}}
          >
            <ArrowUpRight className="w-5 h-5" />
            <span className="text-xs font-medium">Send</span>
          </Button>
          <Button
            variant="outline"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => {/* TODO: Receive */}}
          >
            <ArrowDownLeft className="w-5 h-5" />
            <span className="text-xs font-medium">Receive</span>
          </Button>
          <Button
            variant="outline"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => {/* TODO: Swap */}}
          >
            <RefreshCw className="w-5 h-5" />
            <span className="text-xs font-medium">Swap</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
