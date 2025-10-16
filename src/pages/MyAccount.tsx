import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Bell, Gift, ShoppingBag, TicketPercent, Users, CreditCard, User, MapPin, Store, Headphones, MessageCircle, UserCheck, AlertCircle, UserCircle, Home, Coins } from "lucide-react";
import { useNavigate } from "react-router-dom";
import productImage from "@/assets/product-bottles.jpg";
import product1 from "@/assets/product1.jpg";
import product2 from "@/assets/product2.jpg";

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
  const locknlockBlue = "#0068b7"; // primary accent
  const memberBarcode = "9900 1234 5678";
  const [activeTab, setActiveTab] = useState<'consultation' | 'inspection'>('consultation');

  const renderBarcode = (code: string, height: number, barWidth = 2) => {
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
      <Card className="p-4 rounded-xl">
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
        <div className="mt-3 p-3 rounded-lg border bg-muted/40 text-[12px] leading-relaxed">
          Hãy cập nhật thông tin tài khoản để nhận ngay 300 điểm thưởng và được cập nhật thông tin mới nhất từ LocknLock. <button className="underline" style={{ color: locknlockBlue }}>Cập nhật ngay &gt;&gt;</button>
        </div>

        {/* VIP / Points card - blue top band & white bottom like sample */}
        <Card className="mt-3 p-0 overflow-hidden" style={{ borderColor: locknlockBlue }}>
          {/* Top blue band */}
          <div
            className="px-4 py-3"
            style={{
              backgroundColor: locknlockBlue,
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.12) 2px, transparent 3px), radial-gradient(circle at 70% 50%, rgba(255,255,255,0.12) 2px, transparent 3px), radial-gradient(circle at 40% 80%, rgba(255,255,255,0.12) 2px, transparent 3px)",
              backgroundSize: "120px 120px, 160px 160px, 140px 140px",
              color: "#fff"
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-wide">V.I.P</span>
              <img src="/lnl.png" alt="LocknLock" className="h-4 opacity-90" />
            </div>
          </div>
          {/* Bottom white content */}
          <div className="p-3 bg-white">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg border">
                <p className="text-xs text-muted-foreground">Tổng giá trị mua sắm</p>
                <p className="text-base font-semibold">3.540.000 VND</p>
              </div>
              <div className="p-2 rounded-lg border">
                <p className="text-xs text-muted-foreground">Số điểm hiện có</p>
                <p className="text-base font-semibold">20.000 Points</p>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-[10px] text-center">Member since 07/2025</p>
              <div className="mt-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div className="h-full" style={{ width: "35%", backgroundColor: locknlockBlue }} />
              </div>
              <p className="text-[10px] mt-1">Mua sắm thêm 3.253.000 VND để được nâng hạng</p>
              <Dialog>
                <DialogTrigger asChild>
                  <button className="mt-1 w-full flex flex-col items-center">
                    <div className="bg-white rounded-md px-2 py-1.5 border w-full flex items-center justify-center">
                      {renderBarcode(memberBarcode, 36)}
                    </div>
                    <span className="mt-1 text-[10px] tracking-widest">{memberBarcode}</span>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-sm w-[90vw]">
                  <div className="text-center">
                    <p className="text-sm font-medium mb-3">Member Barcode</p>
                    <div className="bg-white rounded-md p-4 border inline-block w-full max-w-[320px] mx-auto overflow-hidden">
                      {renderBarcode(memberBarcode, 160, 3)}
                    </div>
                    <p className="mt-2 text-xs tracking-widest">{memberBarcode}</p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </Card>

        {/* Quick actions - Mobile: 2 rows (4+4), Desktop: slider */}
        <div className="mt-4">
                  {/* Mobile: Grid layout - 2 rows, 4 items each */}
                  <div className="md:hidden grid grid-cols-4 gap-3">
                    {/* Row 1 */}
                    <button onClick={onGoToOrders} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <ShoppingBag className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">My Order</span>
                    </button>
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <TicketPercent className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">My Voucher</span>
                    </div>
                    <button onClick={onGoToPointHistory} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Gift className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">Point History</span>
                    </button>
                    <button onClick={onGoToRedemptionStore} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Store className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">Redemption Store</span>
                    </button>
                    
                    {/* Row 2 */}
                    <button onClick={onGoToCustomerService} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <CreditCard className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">Membership</span>
                    </button>
                    <button onClick={onGoToReferral} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Users className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">Referral</span>
                    </button>
                    <button onClick={onEditProfile} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <UserCircle className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">Your Profile</span>
                    </button>
                    <button onClick={onEditAddress} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                        <Home className="w-5 h-5" style={{ color: locknlockBlue }} />
                      </div>
                      <span className="text-[10px] text-center">Your Address</span>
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
                      <button onClick={onGoToOrders} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <ShoppingBag className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">My Order</span>
                      </button>
                      <div className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <TicketPercent className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">My Voucher</span>
                      </div>
                      <button onClick={onGoToPointHistory} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Gift className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">Point History</span>
                      </button>
                      <button onClick={onGoToRedemptionStore} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Store className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">Redemption Store</span>
                      </button>
                      <button onClick={onGoToCustomerService} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <CreditCard className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">Membership</span>
                      </button>
                      <button onClick={onGoToReferral} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Users className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">Referral</span>
                      </button>
                      <button onClick={onEditProfile} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <UserCircle className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">Your Profile</span>
                      </button>
                      <button onClick={onEditAddress} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                        <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                          <Home className="w-6 h-6" style={{ color: locknlockBlue }} />
                        </div>
                        <span className="text-xs text-center">Your Address</span>
                      </button>
                    </div>
          </div>
        </div>
      </Card>

      {/* Secondary shortcuts */}
      {/* Reviews slider */}
      <section className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold">Reviews</h2>
          <button onClick={onGoToReviews} className="text-sm text-[#0068b7] hover:underline">View more</button>
        </div>
        <div className="relative">
          <button onClick={() => scrollRow(reviewsRef, "left")} className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">‹</button>
          <button onClick={() => scrollRow(reviewsRef, "right")} className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">›</button>
                  <div ref={reviewsRef} className="flex gap-3 overflow-x-auto md:overflow-x-hidden pb-2 scroll-smooth">
                  {[
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502" },
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010" },
                    { img: product2, name: "Bình nước LocknLock 2.1L, 2 Màu (Xanh Dương, Xanh Lá) - P-00052" },
                    { img: product1, name: "Hộp Đựng Thực Phẩm Interlock, 1300ml, 107x185mm - LocknLock - INL402W" },
                    { img: product2, name: "Hộp Thủy Tinh LocknLock Rose Glass 320ml Màu Anh Đào - LLG246" }
                  ].map((product, i) => (
            <Card key={i} className="min-w-[120px] w-[120px] md:min-w-0 md:basis-1/3 p-2 flex-shrink-0">
              <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-md" />
              <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
              <Button size="sm" className="mt-1.5 rounded-lg text-[9px] h-6 px-2 w-full flex items-center gap-1">
                <span>Review to get 200</span>
                <div className="w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-[8px] font-bold text-white">P</span>
                </div>
              </Button>
            </Card>
          ))}
          </div>
        </div>
      </section>

              {/* Wishlist slider */}
              <section className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold">Wishlist</h2>
                  <button className="text-sm text-[#0068b7] hover:underline">View more</button>
                </div>
                <div className="relative">
                  <button onClick={() => scrollRow(wishlistRef, "left")} className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">‹</button>
                  <button onClick={() => scrollRow(wishlistRef, "right")} className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">›</button>
                  <div ref={wishlistRef} className="flex gap-3 overflow-x-auto md:overflow-x-hidden pb-2 scroll-smooth">
                  {[
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
                    { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
                    { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" }
                  ].map((product, i) => (
                    <Card key={i} className="min-w-[120px] w-[120px] md:min-w-0 md:basis-1/3 p-2 flex-shrink-0">
                      <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-md" />
                      <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
                      <p className="text-[11px] font-semibold mt-1">{product.price}</p>
                      <Button size="sm" variant="outline" className="mt-1.5 rounded-lg text-[9px] h-6 px-2 w-full">Add to cart</Button>
                    </Card>
                  ))}
                  </div>
                </div>
              </section>

      {/* Recently Viewed slider */}
      <section className="mt-6">
        <h2 className="text-base font-semibold mb-3">Recently viewed</h2>
        <div className="relative">
          <button onClick={() => scrollRow(viewedRef, "left")} className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">‹</button>
          <button onClick={() => scrollRow(viewedRef, "right")} className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">›</button>
          <div ref={viewedRef} className="flex gap-3 overflow-x-auto md:overflow-x-hidden pb-2 scroll-smooth">
          {[
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" }
          ].map((product, i) => (
            <Card key={i} className="min-w-[120px] w-[120px] md:min-w-0 md:basis-1/3 p-2 flex-shrink-0">
              <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-md" />
              <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
              <p className="text-[11px] font-semibold mt-1">{product.price}</p>
              <Button size="sm" variant="outline" className="mt-1.5 rounded-lg text-[9px] h-6 px-2 w-full">Add to cart</Button>
            </Card>
          ))}
          </div>
        </div>
              </section>

              {/* Customer Service */}
              <section className="mt-6">
                <h2 className="text-base font-semibold mb-3">Customer Service</h2>
                
                <Card className="p-4">
                  {/* Tabs */}
                  <div className="flex border-b border-gray-200 mb-4 bg-blue-50 rounded-lg p-2">
                    <button 
                      onClick={() => setActiveTab('consultation')}
                      className={`flex-1 pb-2 px-3 text-sm text-center border-b-2 ${
                        activeTab === 'consultation' 
                          ? 'border-blue-600 text-blue-600 font-semibold' 
                          : 'border-transparent text-gray-500'
                      }`}
                    >
                      1:1 Tư Vấn (0)
                    </button>
                    <div className="w-px h-8 bg-gray-300 mx-2"></div>
                    <button 
                      onClick={() => setActiveTab('inspection')}
                      className={`flex-1 pb-2 px-3 text-sm text-center border-b-2 ${
                        activeTab === 'inspection' 
                          ? 'border-blue-600 text-blue-600 font-semibold' 
                          : 'border-transparent text-gray-500'
                      }`}
                    >
                      Tư vấn kiểm tra sản phẩm (0)
                    </button>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Headphones className="w-5 h-5 text-gray-600" />
                    <p className="text-sm text-gray-700">
                      Chăm sóc khách hàng hoạt động từ 8:30 giờ đến 17:30 giờ các ngày trong tuần (nghỉ trưa từ 12 giờ trưa đến 13 giờ)
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <Button className="flex items-center gap-2 bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200">
                      <MessageCircle className="w-4 h-4" />
                      TƯ VẤN TRỰC TIẾP
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4" />
                      1:1 Tư Vấn
                    </Button>
                  </div>

                  {/* Duration Filters */}
                  <div className="flex gap-2 mb-3">
                    <button className="px-3 py-1 text-xs border border-gray-300 rounded-full text-gray-600 hover:border-blue-500 hover:text-blue-600">
                      1 tháng
                    </button>
                    <button className="px-3 py-1 text-xs border-2 border-blue-500 rounded-full text-blue-600 font-medium">
                      3 tháng
                    </button>
                    <button className="px-3 py-1 text-xs border border-gray-300 rounded-full text-gray-600 hover:border-blue-500 hover:text-blue-600">
                      6 tháng
                    </button>
                    <button className="px-3 py-1 text-xs border border-gray-300 rounded-full text-gray-600 hover:border-blue-500 hover:text-blue-600">
                      12 tháng
                    </button>
                  </div>

                  {/* Checkbox Filter */}
                  <div className="flex items-center gap-2 mb-4">
                    <input type="checkbox" id="answered-only" className="w-4 h-4 text-blue-600 border-gray-300 rounded" />
                    <label htmlFor="answered-only" className="text-sm text-gray-700">
                      Chỉ xem các câu hỏi được trả lời
                    </label>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 mb-6"></div>

                  {/* Empty State */}
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                      <AlertCircle className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 text-sm">
                      {activeTab === 'consultation' 
                        ? 'Không có 1:1 câu hỏi tư vấn trong thời gian này'
                        : 'Không có câu hỏi tư vấn kiểm tra sản phẩm trong thời gian này'
                      }
                    </p>
                  </div>

                  {/* Disclaimer */}
                  <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      • Các câu trả lời được cung cấp tuần tự dựa trên việc nhận được, vì vậy vui lòng hiểu rằng có thể không thực hiện được các câu trả lời trong cùng ngày.
                    </p>
                  </div>
                </Card>
              </section>

              <div className="h-24" />
            </main>
  );
};

export default MyAccount;


