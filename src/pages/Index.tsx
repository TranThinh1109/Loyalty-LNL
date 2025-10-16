import { ArrowLeft, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ReferralBanner from "@/components/ReferralBanner";
import CopyableField from "@/components/CopyableField";
import ReferralProgress from "@/components/ReferralProgress";
import InvitationHistory from "@/components/InvitationHistory";

const Index = () => {
  const navigate = useNavigate();
  const referralCode = "LNL - 4PNO0";
  const phoneNumber = "012345490349";
  const referralLink = `https://www.locknlock.vn/vi-vn/account-register?ref=LNL-4PNO0`;
  
  // Mock data - in real app this would come from API
  const totalInvited = 12; // Total number of people invited
  const successfulPurchases = 3; // Number who made their first purchase this month

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Referral</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      {/* Main Content */}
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

      {/* Bottom Navigation Placeholder */}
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

export default Index;
