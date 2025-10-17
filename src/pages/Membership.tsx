import { ArrowLeft, Menu, Check, Star, Crown, Gem, User, Ticket, Coins, Gift, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState, useRef } from "react";

const Membership = () => {
  const navigate = useNavigate();
  const tierSliderRef = useRef<HTMLDivElement>(null);
  const locknlockBlue = "#0068b7";
  const memberBarcode = "9900 1234 5678";

  // Demo data for presentation
  const demoData = {
    user: {
      name: "Nguyễn Văn A",
      memberSince: "07/2023",
      totalSpent: "5.250.000 VND",
      currentPoints: "25.500 Points"
    }
  };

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

  const scrollTierSlider = (direction: "left" | "right") => {
    const el = tierSliderRef.current;
    if (!el) return;
    const delta = el.clientWidth * (direction === "right" ? 1 : -1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const tiers = [
    {
      id: "vip",
      name: "VIP",
      icon: <Crown className="w-6 h-6 text-blue-600" />,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      eligibility: "When there are ≥ 5 purchases and ≥ vnd5,000,000 in purchase amount",
      benefits: [
        "Holiday private-benefit coupon",
        "Free-shipping coupon", 
        "1:1 dedicated consultation",
        "Monthly VIP-only coupon",
        "5% tier discount",
        "3% points accrued on purchases",
        "Birthday/anniversary celebration coupon"
      ]
    },
    {
      id: "golden",
      name: "GOLDEN",
      icon: <Star className="w-6 h-6 text-yellow-600" />,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      eligibility: "When there are ≥ 5 purchases and ≥ vnd5,000,000 in purchase amount",
      benefits: [
        "Holiday private-benefit coupon",
        "Free-shipping coupon",
        "1:1 dedicated consultation", 
        "Monthly VIP-only coupon",
        "5% tier discount",
        "3% points accrued on purchases",
        "Birthday/anniversary celebration coupon"
      ]
    },
    {
      id: "silver",
      name: "SILVER",
      icon: <Gem className="w-6 h-6 text-gray-600" />,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
      eligibility: "When there are ≥ 5 purchases and ≥ vnd5,000,000 in purchase amount",
      benefits: [
        "Holiday private-benefit coupon",
        "Free-shipping coupon",
        "1:1 dedicated consultation",
        "Monthly VIP-only coupon", 
        "5% tier discount",
        "3% points accrued on purchases",
        "Birthday/anniversary celebration coupon"
      ]
    },
    {
      id: "member",
      name: "MEMBER",
      icon: <User className="w-6 h-6 text-gray-600" />,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
      eligibility: "When there are ≥ 5 purchases and ≥ vnd5,000,000 in purchase amount",
      benefits: [
        "Holiday private-benefit coupon",
        "Free-shipping coupon",
        "1:1 dedicated consultation",
        "Monthly VIP-only coupon",
        "5% tier discount", 
        "3% points accrued on purchases",
        "Birthday/anniversary celebration coupon"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl md:max-w-6xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">YOUR MEMBERSHIP</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl md:max-w-6xl mx-auto px-4 py-6 pb-24">
        {/* Your Current Tier Heading */}
        <h2 className="text-lg font-semibold mb-4">Your Current Tier</h2>
        
        {/* VIP Card - Dark blue design with golden crown */}
        <Card className="mb-6 p-0 overflow-hidden shadow-lg mx-auto" style={{ backgroundColor: "#1e2e3c", borderColor: "#1e2e3c", maxWidth: "100%", minHeight: "200px" }}>
          {/* Main dark blue content */}
          <div className="p-4 text-white">
            {/* Top section with crown and VIP text */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-yellow-400" />
                <span className="text-xl font-bold text-yellow-400">V.I.P</span>
              </div>
              <span className="text-sm text-white/80">Member since {demoData.user.memberSince}</span>
            </div>

            {/* Data boxes */}
            <div className="flex gap-3 mb-3">
              <div className="flex-1 p-3 rounded-lg border" style={{ backgroundColor: "#1e2e3c", borderColor: "rgba(255, 255, 255, 0.3)" }}>
                <p className="text-xs text-white/80 mb-1">Tổng giá trị mua sắm</p>
                <p className="text-sm font-bold text-white">{demoData.user.totalSpent}</p>
              </div>
              <div className="flex-1 p-3 rounded-lg border" style={{ backgroundColor: "#1e2e3c", borderColor: "rgba(255, 255, 255, 0.3)" }}>
                <p className="text-xs text-white/80 mb-1">Số điểm hiện có</p>
                <p className="text-sm font-bold text-white">{demoData.user.currentPoints}</p>
              </div>
            </div>

            {/* Progress section */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-white">Chi tiêu: 5.250.000đ / 10.000.000đ</p>
                <p className="text-xs text-white/80">52.5%</p>
              </div>
              <div className="h-2 bg-gray-600 rounded-full overflow-hidden mb-2">
                <div className="h-full rounded-full" style={{ width: "52.5%", backgroundColor: "#60a5fa" }} />
              </div>
              <p className="text-xs text-white">Mua sắm thêm 4.750.000 VND để được nâng hạng</p>
            </div>

            {/* Barcode section */}
            <div className="p-3 rounded-lg" style={{ backgroundColor: "#f3f4f6" }}>
              <div className="flex items-center justify-center">
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="flex items-center justify-center w-full">
                      <div className="bg-white rounded p-2 w-full">
                        {renderBarcode(memberBarcode, 25, 1)}
                      </div>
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
          </div>
        </Card>

        {/* Benefits by Tier */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Benefits by Tier</h2>
          
          {/* Slider for both Mobile and Desktop */}
          <div className="relative overflow-visible">
            <button 
              onClick={() => scrollTierSlider("left")} 
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow hidden md:flex"
            >
              ‹
            </button>
            <button 
              onClick={() => scrollTierSlider("right")} 
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full border bg-white shadow hidden md:flex"
            >
              ›
            </button>
            <div 
              ref={tierSliderRef} 
              className="flex gap-4 overflow-x-auto pb-2 scroll-smooth overflow-y-visible"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {tiers.map((tier) => (
                <Card key={tier.id} className={`min-w-[280px] p-4 ${tier.bgColor} ${tier.borderColor} border-2 ${
                  tier.name === 'VIP' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    {tier.icon}
                    <h3 className={`font-semibold ${tier.color}`}>{tier.name}</h3>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Eligibility (last 12 months)</p>
                    <p className="text-xs text-gray-600">{tier.eligibility}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Tier Discount Benefits</p>
                    <ul className="space-y-1">
                      {tier.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2 text-xs text-gray-600">
                          <Check className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Available Benefits */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Available Benefits</h2>
          
          <div className="space-y-3">
            {/* Monthly Voucher Pack */}
            <Card 
              className="p-4 border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => navigate('/vouchers')}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400 via-purple-400 to-yellow-400 flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Monthly Voucher Pack</h3>
                  <p className="text-sm text-gray-600">Voucher for Membership</p>
                </div>
              </div>
            </Card>

            {/* Redeem Vouchers */}
            <Card 
              className="p-4 border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => navigate('/redemption-store')}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center">
                  <Coins className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Redeem Vouchers</h3>
                  <p className="text-sm text-gray-600">Redeem discount vouchers using your points.</p>
                </div>
              </div>
            </Card>

            {/* Redeem Gifts */}
            <Card 
              className="p-4 border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => navigate('/redemption-store')}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400 via-purple-400 to-yellow-400 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Redeem Gifts</h3>
                  <p className="text-sm text-gray-600">Check which gift you can redeem.</p>
                </div>
              </div>
            </Card>

            {/* Spend Points Before Expire */}
            <Card className="p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400 via-purple-400 to-yellow-400 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Spend the points before expire!</h3>
                  <p className="text-sm text-gray-600">Shopping Now.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 shadow-lg">
        <div className="max-w-2xl md:max-w-6xl mx-auto flex items-center justify-around">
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

export default Membership;

