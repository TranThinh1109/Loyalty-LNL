import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Bell, Gift, ShoppingBag, TicketPercent, Users } from "lucide-react";
import productImage from "@/assets/product-bottles.jpg";
import product1 from "@/assets/product1.jpg";
import product2 from "@/assets/product2.jpg";

type MyAccountProps = {
  onGoToOrders?: () => void;
  onGoToReviews?: () => void;
  onGoToReferral?: () => void;
};

const MyAccount = ({ onGoToOrders, onGoToReviews, onGoToReferral }: MyAccountProps) => {
  const locknlockBlue = "#0068b7"; // primary accent
  const memberBarcode = "9900 1234 5678";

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
          <Bell className="w-5 h-5" />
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

        {/* Quick actions - Mobile: 2 rows, Desktop: slider */}
        <div className="mt-4">
          {/* Mobile: Grid layout */}
          <div className="md:hidden grid grid-cols-4 gap-4">
            <button onClick={onGoToOrders} className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                <ShoppingBag className="w-6 h-6" style={{ color: locknlockBlue }} />
              </div>
              <span className="text-xs">My Order</span>
            </button>
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                <Gift className="w-6 h-6" style={{ color: locknlockBlue }} />
              </div>
              <span className="text-xs">Loyalty Program</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                <TicketPercent className="w-6 h-6" style={{ color: locknlockBlue }} />
              </div>
              <span className="text-xs">My voucher</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                <Bell className="w-6 h-6" style={{ color: locknlockBlue }} />
              </div>
              <span className="text-xs">Thông báo</span>
            </div>
            <button onClick={onGoToReferral} className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                <Users className="w-6 h-6" style={{ color: locknlockBlue }} />
              </div>
              <span className="text-xs">Referral</span>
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
                <span className="text-xs">My Order</span>
              </button>
              <div className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                  <Gift className="w-6 h-6" style={{ color: locknlockBlue }} />
                </div>
                <span className="text-xs">Loyalty Program</span>
              </div>
              <div className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                  <TicketPercent className="w-6 h-6" style={{ color: locknlockBlue }} />
                </div>
                <span className="text-xs">My voucher</span>
              </div>
              <div className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                  <Bell className="w-6 h-6" style={{ color: locknlockBlue }} />
                </div>
                <span className="text-xs">Thông báo</span>
              </div>
              <button onClick={onGoToReferral} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0">
                <div className="w-14 h-14 rounded-full border flex items-center justify-center" style={{ borderColor: locknlockBlue }}>
                  <Users className="w-6 h-6" style={{ color: locknlockBlue }} />
                </div>
                <span className="text-xs">Referral</span>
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
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010" }
          ].map((product, i) => (
            <Card key={i} className="min-w-[120px] w-[120px] md:min-w-0 md:basis-1/3 p-2 flex-shrink-0">
              <img src={product.img} alt={product.name} className="w-full h-20 object-cover rounded-md" />
              <p className="mt-1.5 text-[11px] font-medium line-clamp-2 leading-tight">{product.name}</p>
              <Button size="sm" className="mt-1.5 rounded-lg text-[9px] h-6 px-2 w-full">Review</Button>
            </Card>
          ))}
          </div>
        </div>
      </section>

      {/* Wishlist slider */}
      <section className="mt-6">
        <h2 className="text-base font-semibold mb-3">Wishlist</h2>
        <div className="relative">
          <button onClick={() => scrollRow(wishlistRef, "left")} className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">‹</button>
          <button onClick={() => scrollRow(wishlistRef, "right")} className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow">›</button>
          <div ref={wishlistRef} className="flex gap-3 overflow-x-auto md:overflow-x-hidden pb-2 scroll-smooth">
          {[
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" },
            { img: product2, name: "Máy sấy tóc Jenniferoom công suất 1450W, động cơ BLDC, công nghệ ion âm - 2 Màu - JRG-HD1502", price: "1.890.000 ₫" },
            { img: product1, name: "Khăn Tắm LocknLock Kích Thước 70x140cm, nhiều màu - ETM010", price: "199.000 ₫" }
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
        <Card className="p-3">
          <div className="flex gap-4 border-b pb-2">
            <button className="text-sm font-semibold border-b-2 border-foreground">1:1 Inquiry (0)</button>
            <button className="text-sm text-muted-foreground">Check Product Inquiry (0)</button>
          </div>
          <p className="text-sm mt-3 text-muted-foreground">Customer service operates on weekdays from 8:30 AM to 5:30 PM (lunch break from 12 to 1 PM)</p>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Button variant="outline" className="rounded-lg">LIVE CHAT</Button>
            <Button variant="outline" className="rounded-lg">1:1 Inquiry</Button>
          </div>
          <div className="flex gap-2 mt-3 text-sm">
            {['1 month','3 months','6 months','12 months'].map((t,idx)=> (
              <span key={t} className={`px-3 py-1 rounded-full border ${idx===1? 'bg-secondary' : ''}`}>{t}</span>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm mt-3">
            <input type="checkbox" /> View Only Responded Inquiries
          </label>
          <div className="border-t mt-4 pt-10 pb-8 text-center text-sm text-muted-foreground">
            <div className="w-10 h-10 mx-auto rounded-full border flex items-center justify-center mb-3">!</div>
            NO 1:1 Inquiry records during this period
          </div>
        </Card>
      </section>
      <div className="h-24" />
    </main>
  );
};

export default MyAccount;


