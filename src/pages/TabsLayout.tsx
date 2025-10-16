import { ArrowLeft, Menu } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReferralBanner from "@/components/ReferralBanner";
import CopyableField from "@/components/CopyableField";
import ReferralProgress from "@/components/ReferralProgress";
import InvitationHistory from "@/components/InvitationHistory";
import OrderHistory from "./OrderHistory";
import MyAccount from "./MyAccount";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const TabsLayout = () => {
  const [activeTab, setActiveTab] = useState("account");
  const navigate = useNavigate();
  const referralCode = "LNL - 4PNO0";
  const phoneNumber = "012345490349";
  const referralLink = `https://www.locknlock.vn/vi-vn/account-register?ref=LNL-4PNO0`;
  
  const totalInvited = 12;
  const successfulPurchases = 3;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">My Account</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="sticky top-[57px] z-40 bg-background border-b border-border">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-2xl mx-auto">
          <TabsList className="w-full grid grid-cols-2 rounded-none bg-transparent h-12">
            <TabsTrigger 
              value="account"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              My Account
            </TabsTrigger>
            <TabsTrigger 
              value="orders"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Order History
            </TabsTrigger>
          </TabsList>

          {/* My Account */}
          <TabsContent value="account" className="mt-0">
            <MyAccount
              onGoToOrders={() => setActiveTab("orders")}
              onGoToReviews={() => {
                // Navigate to Reviews page directly
                navigate('/reviews');
              }}
              onGoToReferral={() => navigate('/referral')}
            />
          </TabsContent>



          {/* Order History Tab Content */}
          <TabsContent value="orders" className="mt-0">
            <OrderHistory />
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 shadow-lg">
        <div className="max-w-2xl mx-auto flex items-center justify-around">
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-lg mb-1"></div>
            <span className="text-xs text-muted-foreground">Search</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-lg mb-1"></div>
            <span className="text-xs text-muted-foreground">Cart</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-lg mb-1"></div>
            <span className="text-xs text-muted-foreground">HOME</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-lg mb-1"></div>
            <span className="text-xs text-muted-foreground">History</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-primary rounded-lg mb-1"></div>
            <span className="text-xs text-primary font-medium">My</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default TabsLayout;
