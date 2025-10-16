import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Bell, Gift, ShoppingBag, TicketPercent, Users, CreditCard, User, MapPin, Store, Headphones, MessageCircle, UserCheck, AlertCircle, UserCircle, Home, Coins, ChevronDown, ChevronUp, HelpCircle, FileText, Truck, Shield, MessageSquare, Crown, UserPlus, ArrowRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import productImage from "@/assets/product-bottles.jpg";
import product1 from "@/assets/product1.jpg";
import product2 from "@/assets/product2.jpg";
import { ownedVouchers as demoOwned, redemptionVouchers as demoRedemption } from "./vouchersData";

type MyAccountProps = {
  onGoToOrders?: () => void;
  onGoToReviews?: () => void;
  onGoToReferral?: () => void;
  onGoToCustomerService?: () => void;
  onEditProfile?: () => void;
  onEditAddress?: () => void;
  onGoToPointHistory?: () => void;
  onGoToRedemptionStore?: () => void;
};

const MyAccount = ({ onGoToOrders, onGoToReviews, onGoToReferral, onGoToCustomerService, onEditProfile, onEditAddress, onGoToPointHistory, onGoToRedemptionStore }: MyAccountProps) => {
  const navigate = useNavigate();
  const locknlockBlue = "#0068b7";

  // Demo data for presentation
  const demoData = {
    user: {
      name: "Nguyễn Văn A",
      memberSince: "07/2023",
      totalSpent: "5.250.000 VND",
      currentPoints: "25.500 Points"
    },
    orders: {
      inProcess: 3
    },
    vouchers: {
      available: demoOwned.length + demoRedemption.length
    }
  }; // primary accent
  const memberBarcode = "9900 1234 5678";
  const [isHelpCenterExpanded, setIsHelpCenterExpanded] = useState(false);
  const [isChatExpanded, setIsChatExpanded] = useState(false);

  const renderBarcode = (code: string, height: number, barWidth = 1) => {
    const normalized = code.replace(/\s+/g, "");
    const bits: number[] = [];
    for (let i = 0; i < normalized.length; i++) {
      const v = normalized.charCodeAt(i);
      const b = v.toString(2).padStart(8, "0");
      for (let j = 0; j < b.length; j++) bits.push(b[j] === "1" ? 1 : 0);
      // quiet zone between chars
      bits.push(0, 0, 0);
    }
    const width = bits.length * barWidth;
    let x = 0;
    const bars: JSX.Element[] = [];
    for (let i = 0; i < bits.length; i++) {
      if (bits[i] === 1) {
        bars.push(<rect key={i} x={x} y={0} width={barWidth} height={height} fill="#000" />);
      }
      x += barWidth;
    }
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block w-full h-auto">
        {bars}
      </svg>
    );
  };
  const reviewsRef = React.useRef<HTMLDivElement>(null);
  const wishlistRef = React.useRef<HTMLDivElement>(null);
  const viewedRef = React.useRef<HTMLDivElement>(null);
  const quickActionsRef = React.useRef<HTMLDivElement>(null);

  const scrollRow = (ref: React.RefObject<HTMLDivElement>, dir: "left" | "right") => {
    const el = ref.current;
    if (!el) return;
    const delta = (el.clientWidth) * (dir === "right" ? 1 : -1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 pb-60">
      {/* Header Card with Avatar and name */}
      <Card className="p-4 rounded-none">
        <div className="flex items-center gap-3">
          <Avatar className="w-16 h-16 border">
            <AvatarImage src="/avatar.jpg" alt="User avatar" />
            <AvatarFallback className="text-sm">LB</AvatarFallback>
          </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-bold">LE BAO TRUNG</p>
                    <button className="text-[11px] underline" style={{ color: locknlockBlue }}>Edit profile</button>
                  </div>
                  <button 
                    onClick={() => navigate('/notification')}
                    className="relative"
                  >
                    <Bell className="w-6 h-6" />
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-[10px] text-white font-bold">3</span>
                    </div>
                  </button>
        </div>

        {/* Message banner */}
        <div className="mt-8 p-3 rounded-none border bg-muted/40 text-[12px] leading-relaxed">
          Hãy cập nhật thông tin tài khoản để nhận ngay 300 điểm thưởng và được cập nhật thông tin mới nhất từ LocknLock. <button className="underline" style={{ color: locknlockBlue }}>Cập nhật ngay &gt;&gt;</button>
        </div>

        {/* VIP Card - Dark Design */}
        <Card className="mt-6 mb-6 p-0 overflow-hidden shadow-lg mx-auto" style={{ backgroundColor: "#1e2e3c", borderColor: "#1e2e3c", maxWidth: "500px", minHeight: "200px" }}>
          {/* Main dark blue content */}
          <div className="p-4 text-white">
            {/* Top section with crown and VIP text */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-yellow-400" />
                <span className="text-xl font-bold text-yellow-400">V.I.P</span>
              </div>
              <span className="text-sm text-white/80">Member since 07/2023</span>
            </div>

            {/* Data boxes */}
            <div className="flex gap-3 mb-3">
              <div className="flex-1 p-3 rounded-none border" style={{ backgroundColor: "#1e2e3c", borderColor: "rgba(255, 255, 255, 0.3)" }}>
                <p className="text-xs text-white/80 mb-1">Tổng giá trị mua sắm</p>
                <p className="text-sm font-bold text-white">5.250.000 VND</p>
              </div>
              <div className="flex-1 p-3 rounded-none border" style={{ backgroundColor: "#1e2e3c", borderColor: "rgba(255, 255, 255, 0.3)" }}>
                <p className="text-xs text-white/80 mb-1">Số điểm hiện có</p>
                <p className="text-sm font-bold text-white">25.500 Points</p>
              </div>
            </div>

            {/* Progress section */}
            <div className="mb-4">
              <p className="text-xs text-white mb-2">5.250.000đ / 10.000.000đ</p>
              <div className="h-2 bg-gray-600 rounded-full overflow-hidden mb-2">
                <div className="h-full rounded-full" style={{ width: "35%", backgroundColor: "#60a5fa" }} />
              </div>
              <p className="text-xs text-white">Mua sắm thêm 3.253.000 VND để được nâng hạng</p>
            </div>

            {/* Barcode section */}
            <div className="p-2 rounded-none" style={{ backgroundColor: "#f3f4f6" }}>
              <div className="flex items-center justify-center">
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="flex items-center justify-center w-full">
                      <div className="bg-white rounded p-2 w-full">
                        {renderBarcode(memberBarcode, 20, 1)}
                      </div>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-sm w-[90vw]">
                    <div className="text-center">
                      <p className="text-sm font-medium mb-3">Member Barcode</p>
                      <div className="bg-white rounded-none p-4 border inline-block w-full max-w-[320px] mx-auto overflow-hidden">
                        {renderBarcode(memberBarcode, 160, 3)}
                      </div>
                      <p className="mt-2 text-xs tracking-widest">{memberBarcode}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick actions - Mobile: 2 rows (4+4), Desktop: slider */}
        <div className="mt-4">
                  {/* Mobile: Grid layout - 2 rows, 4 items each */}
                  <div className="md:hidden grid grid-cols-4 gap-3">
                    {/* Row 1 */}
                    <button onClick={onGoToOrders} className="flex flex-col items-center gap-2 relative">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <ShoppingBag className="w-5 h-5" style={{ color: locknlockBlue }} />
                        {/* Badge for orders in process */}
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold border-2 border-white">
                          {demoData.orders.inProcess}
                        </div>
                      </div>
                      <span className="text-xs text-center">My Order</span>
                    </button>
                    <button onClick={() => navigate('/vouchers')} className="flex flex-col items-center gap-2 relative">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <TicketPercent className="w-5 h-5" style={{ color: locknlockBlue }} />
                        {/* Badge for available vouchers */}
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold border-2 border-white">
                          {demoData.vouchers.available}
                        </div>
                      </div>
                      <span className="text-xs text-center">My Voucher</span>
                    </button>
                    <button onClick={onGoToPointHistory} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Gift className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-xs text-center">Point History</span>
                    </button>
                    <button onClick={() => navigate('/redemption-store')} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Store className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-xs text-center">Redemption Store</span>
                    </button>
                    
                    {/* Row 2 */}
                    <button onClick={onGoToCustomerService} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <CreditCard className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-xs text-center">Membership</span>
                    </button>
                    <button onClick={onGoToReferral} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Users className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-xs text-center">Referral</span>
                    </button>
                    <button onClick={onEditProfile} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <UserCircle className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-xs text-center">Your Profile</span>
                    </button>
                    <button onClick={onEditAddress} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Home className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-xs text-center">Your Address</span>
                    </button>
                  </div>

          {/* Desktop: Slider layout */}
          <div className="hidden md:block relative">
            <button 
              onClick={() => scrollRow(quickActionsRef, "left")} 
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow"
            >
              ‹
            </button>
            <button 
              onClick={() => scrollRow(quickActionsRef, "right")} 
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow"
            >
              ›
            </button>
                    <div ref={quickActionsRef} className="flex gap-4 overflow-x-hidden pb-2 scroll-smooth">
                      <button onClick={onGoToOrders} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0 relative">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <ShoppingBag className="w-6 h-6" style={{ color: locknlockBlue }} />
                          {/* Badge for orders in process */}
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold border-2 border-white">
                            {demoData.orders.inProcess}
                          </div>
                        </div>
                        <span className="text-sm text-center">My Order</span>
                      </button>
                      <button onClick={() => navigate('/vouchers')} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0 relative">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <TicketPercent className="w-6 h-6" style={{ color: locknlockBlue }} />
                          {/* Badge for available vouchers */}
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold border-2 border-white">
                            {demoData.vouchers.available}
                          </div>
                        </div>
                        <span className="text-sm text-center">My Voucher</span>
                      </button>
                      <button onClick={onGoToPointHistory} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Gift className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-sm text-center">Point History</span>
                      </button>
                      <button onClick={() => navigate('/redemption-store')} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Store className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-sm text-center">Redemption Store</span>
                      </button>
                      <button onClick={onGoToCustomerService} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <CreditCard className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-sm text-center">Membership</span>
                      </button>
                      <button onClick={onGoToReferral} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Users className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-sm text-center">Referral</span>
                      </button>
                      <button onClick={onEditProfile} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <UserCircle className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-sm text-center">Your Profile</span>
                      </button>
                      <button onClick={onEditAddress} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Home className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-sm text-center">Your Address</span>
                      </button>
                    </div>
          </div>
        </div>
      </Card>

      {/* Secondary shortcuts */}
      {/* Loyalty Program Section */}
      <section className="mt-6">
        {/* Header with Point Icon */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <img src="/Point.png" alt="Lock Points" className="w-8 h-8" />
            <h2 className="text-2xl font-bold text-gray-900">How to earn Lock points</h2>
          </div>
          <p className="text-gray-600 text-sm">Discover the many ways to earn rewards with LocknLock</p>
        </div>

        {/* Three Ways to Earn Points */}
        <div className="space-y-4">
          {/* 1. Purchase an Order */}
          <Card className="p-6 border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Purchase an order</h3>
                <p className="text-gray-600 text-sm mb-2">Earn points with every purchase you make</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">1 point per 1,000 VND</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </Card>

          {/* 2. Invite a Friend */}
          <Card 
            className="p-6 border-0 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50 hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={onGoToReferral}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <UserPlus className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Invite friends to join LocknLock</h3>
                <p className="text-gray-600 text-sm mb-2">Share the LocknLock experience and earn bonus points</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">5000 points per referral</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </Card>

          {/* 3. Review Products */}
          <Card 
            className="p-6 border-0 shadow-lg bg-gradient-to-r from-yellow-50 to-amber-50 hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={onGoToReviews}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Review your purchased products</h3>
                <p className="text-gray-600 text-sm mb-2">Share your experience and help other customers</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">200 points per review</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </Card>
        </div>

      </section>

      {/* Reviews Grid */}
      <section className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold">Reviews</h2>
                  <button onClick={onGoToReviews} className="text-sm text-[#0068b7] hover:underline">View more</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502" },
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010" },
                    { img: product2, name: "Bình nước LocknLock 2.1L, 2 Màu (Xanh Dương, Xanh Lá) - P-00052" },
                    { img: product1, name: "Hộp Đựng Thực Phẩm Interlock, 1300ml, 107x185mm - LocknLock - INL402W" },
                    { img: product2, name: "Hộp Thủy Tinh LocknLock Rose Glass 320ml Màu Anh Đào - LLG246" }
                  ].map((product, i) => (
            <Card key={i} className="p-2 rounded-none">
              <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-none" />
              <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
              <Button size="sm" className="mt-1.5 rounded-none text-[9px] h-6 px-2 w-full flex items-center gap-1">
                <span>Review to get 200</span>
                <div className="w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-[8px] font-bold text-white">P</span>
                </div>
              </Button>
            </Card>
          ))}
        </div>
      </section>

              {/* Wishlist Grid */}
              <section className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold">Wishlist</h2>
                  <button className="text-sm text-[#0068b7] hover:underline">View more</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" }
                  ].map((product, i) => (
                    <Card key={i} className="p-2 rounded-none">
                      <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-none" />
                      <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
                      <p className="text-[11px] font-semibold mt-1">{product.price}</p>
                      <Button size="sm" variant="outline" className="mt-1.5 rounded-none text-[9px] h-6 px-2 w-full">Add to cart</Button>
                    </Card>
                  ))}
                </div>
              </section>

      {/* Recently Viewed Grid */}
      <section className="mt-6">
        <h2 className="text-base font-semibold mb-3">Recently viewed</h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" }
          ].map((product, i) => (
            <Card key={i} className="p-2 rounded-none">
              <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-none" />
              <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
              <p className="text-[11px] font-semibold mt-1">{product.price}</p>
              <Button size="sm" variant="outline" className="mt-1.5 rounded-none text-[9px] h-6 px-2 w-full">Add to cart</Button>
            </Card>
          ))}
        </div>
      </section>

              {/* Customer Service */}
              <section className="mt-6">
                <h2 className="text-base font-semibold mb-3">Customer Service</h2>
                
                <div className="space-y-3">
                  {/* Trung tâm trợ giúp */}
                  <Card className="overflow-hidden">
                    <button 
                      onClick={() => setIsHelpCenterExpanded(!isHelpCenterExpanded)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <HelpCircle className="w-5 h-5 text-gray-600" />
                        <span className="font-medium">Trung tâm trợ giúp</span>
                      </div>
                      {isHelpCenterExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                    
                    {isHelpCenterExpanded && (
                      <div className="border-t border-gray-200">
                        <div className="p-4 space-y-3">
                          <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-none transition-colors">
                            <Shield className="w-4 h-4 text-gray-600" />
                            <span className="text-sm">Chính sách bảo mật</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-none transition-colors">
                            <Truck className="w-4 h-4 text-gray-600" />
                            <span className="text-sm">Chính sách giao hàng, đổi hàng, hoàn tiền</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-none transition-colors">
                            <FileText className="w-4 h-4 text-gray-600" />
                            <span className="text-sm">Các điều khoản và điều kiện</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-none transition-colors">
                            <Shield className="w-4 h-4 text-gray-600" />
                            <span className="text-sm">Chính sách bảo hành sản phẩm</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </Card>

                  {/* Trò chuyện với LocknLock */}
                  <Card className="overflow-hidden">
                    <button 
                      onClick={() => setIsChatExpanded(!isChatExpanded)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-5 h-5 text-gray-600" />
                        <span className="font-medium">Trò chuyện với LocknLock</span>
                      </div>
                      {isChatExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                    
                    {isChatExpanded && (
                      <div className="border-t border-gray-200">
                        <div className="p-4 space-y-4">
                          {/* Operating Hours */}
                          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-none">
                            <Headphones className="w-5 h-5 text-gray-600" />
                            <div className="text-sm text-gray-700">
                              <p>Chăm sóc khách hàng: 8:30–17:30 (nghỉ trưa 12:00–13:00), Thứ 2–Thứ 6.</p>
                              <p className="font-medium mt-1">Hotline: 1900 5351</p>
                            </div>
                          </div>

                          {/* Disclaimer */}
                          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-none">
                            <AlertCircle className="w-5 h-5 text-gray-600" />
                            <p className="text-sm text-gray-700">
                              Các yêu cầu được xử lý theo thứ tự nhận, nên có thể không phản hồi trong ngày. Mong quý khách thông cảm.
                            </p>
                          </div>

                          {/* Action Buttons */}
                          <div className="grid grid-cols-2 gap-3">
                            <Button className="flex items-center gap-2 bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200">
                              <MessageCircle className="w-4 h-4" />
                              TƯ VẤN TRỰC TIẾP
                            </Button>
                            <Button variant="outline" className="flex items-center gap-2">
                              <UserCheck className="w-4 h-4" />
                              1:1 Tư Vấn
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                </div>
              </section>

              {/* Có thể bạn sẽ thích - Mobile only */}
              <section className="mt-6 md:hidden">
                <h2 className="text-base font-semibold text-center mb-4">--- Có thể bạn sẽ thích ---</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { img: "/product3.jpg", name: "Hộp đựng thực phẩm LocknLock cao cấp", price: "299.000 ₫" },
                    { img: "/Product4.jpg", name: "Bộ sản phẩm LocknLock đa năng", price: "599.000 ₫" },
                    { img: "/product3.jpg", name: "Khăn tắm LocknLock siêu thấm", price: "199.000 ₫" },
                    { img: "/product3.jpg", name: "Bình nước LocknLock 2.1L", price: "399.000 ₫" },
                    { img: "/Product4.jpg", name: "Máy sấy tóc LocknLock công nghệ mới", price: "1.299.000 ₫" },
                    { img: "/product6.jpg", name: "Hộp thủy tinh LocknLock Rose Glass", price: "249.000 ₫" },
                    { img: "/product6.jpg", name: "Bộ nồi LocknLock chống dính cao cấp", price: "899.000 ₫" },
                    { img: "/product7.jpg", name: "Máy xay sinh tố LocknLock đa năng", price: "699.000 ₫" },
                    { img: "/product7.jpg", name: "Bộ dao kéo LocknLock không gỉ", price: "349.000 ₫" },
                    { img: "/product6.jpg", name: "Nồi áp suất LocknLock an toàn", price: "1.199.000 ₫" },
                    { img: "/product7.jpg", name: "Máy ép trái cây LocknLock tốc độ cao", price: "799.000 ₫" },
                    { img: "/product3.jpg", name: "Bộ thớt LocknLock chống vi khuẩn", price: "199.000 ₫" },
                    { img: "/product3.jpg", name: "Bộ nồi LocknLock chống dính cao cấp", price: "899.000 ₫" },
                    { img: "/product6.jpg", name: "Máy xay sinh tố LocknLock đa năng", price: "699.000 ₫" },
                    { img: "/product3.jpg", name: "Bộ dao kéo LocknLock không gỉ", price: "349.000 ₫" },
                    { img: "/product7.jpg", name: "Nồi áp suất LocknLock an toàn", price: "1.199.000 ₫" },
                    { img: "/product6.jpg", name: "Máy ép trái cây LocknLock tốc độ cao", price: "799.000 ₫" }
                  ].map((product, i) => (
                    <Card key={i} className="p-2 rounded-none">
                      <img src={product.img} alt={product.name} className="w-full h-36 object-cover rounded-none" />
                      <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
                      <p className="text-[11px] font-semibold mt-1">{product.price}</p>
                    </Card>
                  ))}
                </div>
              </section>

              <div className="h-24" />
            </main>
  );
};

export default MyAccount;


