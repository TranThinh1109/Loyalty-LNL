import React, { useState } from "react";
import { ArrowLeft, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { ownedVouchers as demoOwned, redemptionVouchers as demoRedemption } from "./vouchersData";

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-700">{children}</span>
);

const renderBarcode = (code: string, height: number, barWidth = 2) => {
  const normalized = code.replace(/\s+/g, "");
  const bits: number[] = [];
  for (let i = 0; i < normalized.length; i++) {
    const v = normalized.charCodeAt(i);
    const b = v.toString(2).padStart(8, "0");
    for (let j = 0; j < b.length; j++) bits.push(b[j] === "1" ? 1 : 0);
    bits.push(0, 0, 0);
  }
  const width = bits.length * barWidth;
  let x = 0;
  const bars: JSX.Element[] = [];
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === 1) bars.push(<rect key={i} x={x} y={0} width={barWidth} height={height} fill="#000" />);
    x += barWidth;
  }
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block w-full h-auto">
      {bars}
    </svg>
  );
};

const Vouchers = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"owned" | "redemption">("owned");
  const [ownedVisible, setOwnedVisible] = useState<number>(3);

  return (
    <div className="flex h-[100dvh] flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Vouchers</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-2xl mx-auto w-full px-4 pt-3">
        <div className="grid grid-cols-2 border-b border-border relative">
          <button
            onClick={() => setActiveTab("owned")}
            className={`text-center py-2 text-sm font-medium relative ${
              activeTab === "owned" ? "text-foreground border-b-2 border-blue-500" : "text-muted-foreground"
            }`}
          >
            Owned Vouchers
            <span className="absolute right-0 top-2 bottom-2 w-px bg-border" aria-hidden />
          </button>
          <button
            onClick={() => setActiveTab("redemption")}
            className={`text-center py-2 text-sm font-medium ${
              activeTab === "redemption" ? "text-foreground border-b-2 border-blue-500" : "text-muted-foreground"
            }`}
          >
            Redemption Vouchers
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 pb-40 flex-1 overflow-y-auto overscroll-y-contain pt-3">
        {activeTab === "owned" ? (
          <div className="space-y-4">
            {demoOwned.slice(0, ownedVisible).map((v) => (
              <Card key={v.id} className="p-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge>{v.type}</Badge>
                      {v.type === "ORDER" && <span className="text-[10px] text-blue-600 font-semibold">VIP Only</span>}
                    </div>
                    <h3 className="text-lg font-semibold leading-tight">{v.title}</h3>
                    <p className="text-xs text-muted-foreground">{v.description}</p>
                    {v.extra && <p className="text-[11px] text-muted-foreground">{v.extra}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-muted-foreground">Expiration date: {v.expiration}</p>
                    <button className="text-[11px] text-blue-600 mt-1">{v.usage} ▸</button>
                    {v.percentText && (
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-semibold">
                        {v.percentText}
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-3 px-4">
                  <div className="bg-white border rounded-none p-3">
                    {renderBarcode(v.barcode, 48, 2)}
                  </div>
                  <p className="text-center mt-1 text-[10px] tracking-widest">{v.barcode}</p>
                </div>
              </Card>
            ))}
            {ownedVisible < demoOwned.length ? (
              <div className="text-center">
                <button
                  className="text-sm text-blue-600"
                  onClick={() => setOwnedVisible((v) => Math.min(v + 3, demoOwned.length))}
                >
                  View more
                </button>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="space-y-4">
            {demoRedemption.map((v) => (
              <Card key={v.id} className="p-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge>{v.type}</Badge>
                    </div>
                    <h3 className="text-lg font-semibold leading-tight">{v.title}</h3>
                    <p className="text-xs text-muted-foreground">{v.description}</p>
                    {v.extra && <p className="text-[11px] text-muted-foreground">{v.extra}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-muted-foreground">Expiration date: {v.expiration}</p>
                  </div>
                </div>
                <div className="mt-3 px-4">
                  <div className="bg-white border rounded-none p-3">
                    {renderBarcode(v.barcode, 48, 2)}
                  </div>
                  <p className="text-center mt-1 text-[10px] tracking-widest">{v.barcode}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Notes */}
      <div className="max-w-2xl mx-auto w-full px-4 pb-6">
        <Card className="p-4 bg-muted/40 text-[12px] leading-relaxed">
          <ul className="list-disc pl-4 space-y-2">
            <li>Expired coupons will not be reissued, so please make sure to use them within the expiration period.</li>
            <li>Coupons can be applied at the payment stage - under the discount benefits.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default Vouchers;


