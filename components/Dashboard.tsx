"use client"

import { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar  from "@/components/AppSidebar";
import { AccountBalance } from "@/components/AccountBalance";
import { AccountKeys } from "@/components/AccountKeys";
import { QuickActions } from "@/components/QuickActions";

const Dashboard = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <SidebarProvider>
    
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

            {/* Content Grid */}
            <div className="grid gap-8 md:grid-cols-2">
              {/* Left column */}
              <div className="space-y-6">
                <AccountBalance />
                <QuickActions />
              </div>

              {/* Right column */}
              <div>
                <AccountKeys selected={selectedIndex} />
              </div>
            </div>
          </div>
        </main>
        </SidebarInset>
      </div>
     </SidebarProvider>
  );
};

export default Dashboard;
