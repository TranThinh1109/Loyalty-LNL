import { ArrowLeft, Menu } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReferralBanner from "@/components/ReferralBanner";
import CopyableField from "@/components/CopyableField";
import ReferralProgress from "@/components/ReferralProgress";
import InvitationHistory from "@/components/InvitationHistory";
import Reviews from "./Reviews";
import OrderHistory from "./OrderHistory";
import MyAccount from "./MyAccount";

const TabsLayout = () => {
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
        <Tabs defaultValue="account" className="max-w-2xl mx-auto">
          <TabsList className="w-full grid grid-cols-4 rounded-none bg-transparent h-12">
            <TabsTrigger 
              value="account"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              My Account
            </TabsTrigger>
            <TabsTrigger 
              value="referral"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Referral
            </TabsTrigger>
            <TabsTrigger 
              value="reviews"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Reviews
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
              onGoToOrders={() => document.querySelector('[data-value="orders"]')?.dispatchEvent(new Event('click', { bubbles: true }))}
              onGoToReviews={() => document.querySelector('[data-value="reviews"]')?.dispatchEvent(new Event('click', { bubbles: true }))}
            />
          </TabsContent>

          {/* Referral Tab Content */}
          <TabsContent value="referral" className="mt-0">
            <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
              <ReferralBanner />

              <div className="mb-6">
                <CopyableField 
                  label="Your Referral Code" 
                  value={referralCode}
                />
                
                <CopyableField 
                  label="Your Phone Number" 
                  value={phoneNumber}
                />
                
                <CopyableField 
                  label="Your Referral Link" 
                  value={referralLink}
                />
              </div>

              <ReferralProgress 
                totalInvited={totalInvited}
                successfulPurchases={successfulPurchases}
              />

              <InvitationHistory />
            </main>
          </TabsContent>

          {/* Reviews Tab Content */}
          <TabsContent value="reviews" className="mt-0">
            <Reviews />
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
