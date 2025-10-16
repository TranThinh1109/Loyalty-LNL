import React, { useMemo, useState } from "react";
import { ArrowLeft, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { redemptionVouchers, type Voucher } from "./vouchersData";
import { toast } from "@/components/ui/sonner";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const RedemptionStore = () => {
  const navigate = useNavigate();
  const [points, setPoints] = useState<number>(2500);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingVoucher, setPendingVoucher] = useState<Voucher | null>(null);

  const orderedVouchers = useMemo(() => {
    const top = new Set(["r6", "r7"]);
    return [...redemptionVouchers].sort((a, b) => {
      const aTop = top.has(a.id);
      const bTop = top.has(b.id);
      if (aTop === bTop) return 0;
      return aTop ? -1 : 1;
    });
  }, []);

  const onRedeem = (pointsCost: number | undefined) => {
    const cost = pointsCost ?? 0;
    if (points >= cost) {
      const remaining = points - cost;
      setPoints(remaining);
      toast.success(`✅ Voucher added to your wallet. You have ${remaining.toLocaleString()} points remaining.`);
    } else {
      const needMore = cost - points;
      toast.error(`Not enough points. You need ${needMore.toLocaleString()} more points to redeem this voucher.`);
    }
  };

  return (
    <div className="flex h-[100dvh] flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Point Redemption Store</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pb-40 flex-1 overflow-y-auto overscroll-y-contain pt-3 space-y-4">
        <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
          <p className="text-sm font-semibold mb-2">Your Points Wallet</p>
          <div className="flex items-center gap-3">
            <img src="/Point.png" alt="Points" className="w-8 h-8" />
            <div>
              <p className="text-2xl font-bold text-blue-600">{points.toLocaleString()} <span className="text-sm font-medium text-muted-foreground">Points</span></p>
              <p className="text-xs text-muted-foreground">Turn your points into exciting rewards today</p>
            </div>
          </div>
        </Card>
        {orderedVouchers.map((v) => (
          <Card key={v.id} className="p-0 overflow-hidden">
            <div className="p-4 flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-700">EVENT</span>
                  {v.extra && !/vip/i.test(v.extra) && v.extra.toLowerCase() !== 'event' && (
                    <span className="text-[10px] text-blue-600 font-medium">{v.extra}</span>
                  )}
                </div>
                <div className="text-2xl font-bold text-blue-600">{v.title.startsWith("5%") || v.title.startsWith("7%") ? v.title.split(" ")[0] : ""}</div>
                <div className="text-sm font-semibold">{v.name ?? "Voucher"}</div>
                <p className="text-[11px] text-muted-foreground">{v.description}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground">Expiration date: {v.expiration}</p>
                <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-semibold">99x</div>
              </div>
            </div>
            <div className="border-t border-dashed border-border" />
            <div className="p-3">
              <button
                onClick={() => {
                  setPendingVoucher(v);
                  setIsConfirmOpen(true);
                }}
                className="w-full py-3 text-sm font-semibold rounded-full"
                style={{ backgroundColor: "#EDF6FF", color: "#0071E3" }}
              >
                REDEEM – {v.pointsCost ?? 0}P
              </button>
            </div>
          </Card>
        ))}

        <div className="text-center">
          <button className="text-sm text-blue-600">View more</button>
        </div>

        <Card className="p-4 bg-muted/40 text-[12px] leading-relaxed">
          <ul className="list-disc pl-4 space-y-2">
            <li>Expired coupons will not be reissued, so please make sure to use them within the expiration period.</li>
            <li>Coupons can be applied at the payment stage - under the discount benefits.</li>
          </ul>
        </Card>

        <div className="text-center text-sm font-semibold text-blue-700 md:hidden">Redeem points, get a voucher!</div>
      </main>

      <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <DialogContent className="max-w-md w-[90vw] sm:w-full rounded-xl">
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2"><span>🎁</span><p>You’re redeeming: <span className="font-medium">{pendingVoucher?.name ?? pendingVoucher?.title ?? ''}</span></p></div>
            <div className="flex items-start gap-2"><img src="/Point.png" alt="points" className="w-4 h-4 mt-0.5" /><p>Cost: {(pendingVoucher?.pointsCost ?? 0).toLocaleString()} Points</p></div>
            <div className="flex items-start gap-2"><span>💰</span><p>Remaining Balance: {(points - (pendingVoucher?.pointsCost ?? 0)).toLocaleString()} Points</p></div>
            <div className="my-2 border-t border-border w-full" />
            <p>Once redeemed, points can’t be refunded.</p>
            <p className="text-xs text-muted-foreground">Your voucher will appear in "Redemption Voucher" instantly.</p>
          </div>
          <DialogFooter className="flex-row justify-center gap-3">
            <Button
              onClick={() => {
                if (pendingVoucher) onRedeem(pendingVoucher.pointsCost);
                setIsConfirmOpen(false);
              }}
              className="flex-1 max-w-[170px]"
            >
              Redeem Now 🎉
            </Button>
            <Button variant="outline" onClick={() => setIsConfirmOpen(false)} className="flex-1 max-w-[170px]">Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RedemptionStore;


