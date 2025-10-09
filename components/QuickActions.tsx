import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react";

interface QuickActionsProps{
  modal: (val: boolean) => void
  receiveModal: (val: boolean) => void
}

export function QuickActions({modal, receiveModal}: QuickActionsProps) {

  const setModal = () => {
    modal(true);
  }
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => setModal()}
          >
            <ArrowUpRight className="w-5 h-5" />
            <span className="text-xs font-medium">Send</span>
          </Button>
          <Button
            variant="outline"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => receiveModal(true)}
          >
            <ArrowDownLeft className="w-5 h-5" />
            <span className="text-xs font-medium">Receive</span>
          </Button>
          
        </div>
      </CardContent>
    </Card>
  );
}
