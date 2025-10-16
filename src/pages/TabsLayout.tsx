import { ArrowLeft, Menu } from "lucide-react";
import MyAccount from "./MyAccount";
import { useNavigate } from "react-router-dom";

const TabsLayout = () => {
  const navigate = useNavigate();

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

      {/* Main Content - No tabs needed */}
      <div className="max-w-2xl mx-auto">
                <MyAccount
                  onGoToOrders={() => navigate('/orders')}
                  onGoToReviews={() => {
                    // Navigate to Reviews page directly
                    navigate('/reviews');
                  }}
                  onGoToReferral={() => navigate('/referral')}
                  onGoToCustomerService={() => navigate('/membership')}
                  onEditProfile={() => {
                    alert('Edit Profile feature coming soon!');
                  }}
                  onEditAddress={() => {
                    alert('Edit Address feature coming soon!');
                  }}
                  onGoToPointHistory={() => navigate('/point-history')}
                  onGoToRedemptionStore={() => {
                    alert('Redemption Store feature coming soon!');
                  }}
                />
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
