import { ArrowLeft, Menu, ShoppingBag, TicketPercent, Gift, Store, CreditCard, Users, Star, UserCircle, Home } from "lucide-react";
import MyAccount from "./MyAccount";
import { useNavigate } from "react-router-dom";

const TabsLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm md:hidden">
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

      {/* Desktop Layout with Sidebar */}
      <div className="hidden md:flex min-h-screen">
        {/* Left Sidebar */}
        <aside className="w-64 bg-card border-r border-border p-4">
          <div className="sticky top-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-sm font-bold text-gray-600">LB</span>
              </div>
              <h2 className="text-lg font-bold">My Account</h2>
            </div>
            
            {/* Navigation Menu */}
            <nav className="space-y-2">
              <button 
                onClick={() => navigate('/orders')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <ShoppingBag className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">My Orders</span>
                <div className="ml-auto w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  3
                </div>
              </button>

              <button 
                onClick={() => navigate('/vouchers')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <TicketPercent className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">My Vouchers</span>
                <div className="ml-auto w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  5
                </div>
              </button>

              <button 
                onClick={() => navigate('/point-history')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <Gift className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Point History</span>
              </button>

              <button 
                onClick={() => navigate('/redemption-store')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <Store className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Redemption Store</span>
              </button>

              <button 
                onClick={() => navigate('/membership')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <CreditCard className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Membership</span>
              </button>

              <button 
                onClick={() => navigate('/referral')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <Users className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Referral</span>
              </button>

              <button 
                onClick={() => navigate('/reviews')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <Star className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Reviews</span>
              </button>

              <button 
                onClick={() => alert('Edit Profile feature coming soon!')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <UserCircle className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Your Profile</span>
              </button>

              <button 
                onClick={() => alert('Edit Address feature coming soon!')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "#0068b7" }}>
                  <Home className="w-4 h-4" style={{ color: "#0068b7" }} />
                </div>
                <span className="font-medium">Your Address</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 mr-4">
          <MyAccount
            onGoToOrders={() => navigate('/orders')}
            onGoToReviews={() => navigate('/reviews')}
            onGoToReferral={() => navigate('/referral')}
            onGoToCustomerService={() => navigate('/membership')}
            onEditProfile={() => alert('Edit Profile feature coming soon!')}
            onEditAddress={() => alert('Edit Address feature coming soon!')}
            onGoToPointHistory={() => navigate('/point-history')}
            onGoToRedemptionStore={() => alert('Redemption Store feature coming soon!')}
          />
        </main>
      </div>

      {/* Mobile Content */}
      <div className="md:hidden">
        <div className="max-w-2xl mx-auto">
          <MyAccount
            onGoToOrders={() => navigate('/orders')}
            onGoToReviews={() => navigate('/reviews')}
            onGoToReferral={() => navigate('/referral')}
            onGoToCustomerService={() => navigate('/membership')}
            onEditProfile={() => alert('Edit Profile feature coming soon!')}
            onEditAddress={() => alert('Edit Address feature coming soon!')}
            onGoToPointHistory={() => navigate('/point-history')}
            onGoToRedemptionStore={() => alert('Redemption Store feature coming soon!')}
          />
        </div>
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 shadow-lg md:hidden">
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
