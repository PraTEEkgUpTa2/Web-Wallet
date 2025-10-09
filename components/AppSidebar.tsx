import { Shield, Plus, Wallet } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { useWalletKey } from "@/lib/WalletContext";

interface AppSidebarProps{
    selected: number,
    setSelected: (index: number) => void
}

const AppSidebar = ({selected, setSelected}: AppSidebarProps) => {

    const { accounts, addAccount } = useWalletKey();
    
  return (
    <Sidebar className="border-r">
      <SidebarHeader className="border-b p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
            <Shield className="w-4 h-4 text-background" />
          </div>
          <span className="font-display font-semibold text-lg">Solfinity Wallet</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground px-4">
            Accounts
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accounts.map((account,idx) => (
                <SidebarMenuItem key={idx}>
                  <SidebarMenuButton
                    onClick={() => setSelected(idx)}
                    isActive={selected === idx}
                    className="px-4"
                  >
                    <Wallet className="w-4 h-4" />
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Account {idx+1}</span>
                      <span className="text-xs text-muted-foreground">0.00 SOL</span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <Button 
          variant="outline" 
          className="w-full justify-start gap-2"
          onClick={addAccount}
        >
          <Plus className="w-4 h-4" />
          Add Account
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar