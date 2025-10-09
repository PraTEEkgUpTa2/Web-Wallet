"use client"

import { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar  from "@/components/AppSidebar";
import { AccountBalance } from "@/components/AccountBalance";
import { AccountKeys } from "@/components/AccountKeys";
import { QuickActions } from "@/components/QuickActions";
import Transfer from "./SendToken";
import Receive from "./Receive";

const Dashboard = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [receiveModal, setReceiveModal] = useState<boolean>(false);
  const [balance, setBalance] = useState<number>(0);

  return (
    <SidebarProvider>
      {!showModal && !receiveModal && (
    <div className="min-h-screen flex w-full">
        <AppSidebar 
          selected={selectedIndex}
          setSelected={setSelectedIndex}
        />
        <SidebarInset className="flex-1">
          <main className="p-8 ml-50">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-display font-bold tracking-tight mb-1">
                Account {selectedIndex + 1}
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your digital assets and keys
              </p>
            </div>
            
          
            <div className="grid gap-8 md:grid-cols-2">
             
              <div className="space-y-6">
                <AccountBalance selected={selectedIndex} onBalanceChange={setBalance} />
                <QuickActions modal={setShowModal} receiveModal={setReceiveModal} />
              </div>

          
              <div>
                <AccountKeys selected={selectedIndex} />
              </div>
            </div>
          </div>
        </main>
        </SidebarInset>
      </div>)}

      {showModal && !receiveModal && <Transfer modal={setShowModal} selected={selectedIndex} balance={balance} />}
      {receiveModal && <Receive modal={setReceiveModal} selected={selectedIndex} />}
      
     </SidebarProvider>
  );
};

export default Dashboard;
