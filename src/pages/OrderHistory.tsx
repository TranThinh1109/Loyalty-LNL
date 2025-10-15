import { ArrowLeft, Menu, Filter, Search, ChevronRight, Truck, X, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import productImage from "@/assets/product-bottles.jpg";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useMemo, useState } from "react";

type OrderItem = {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  image: string;
  returnedQty?: number; // for partial return (online)
  pointsReward?: number; // loyalty points per item
};

type Order = {
  id: string;
  date: string;
  store?: string; // if present => offline order
  status: string;
  points: number;
  items: OrderItem[];
  total: number;
  returnType?: "full_offline" | "partial_online" | "cancelled_online";
  pointsDeducted?: number; // for full offline return
  refundAmount?: number; // for partial online return
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(amount);

const calcItemPoints = (item: OrderItem) => {
  const effectiveQty = (item.qty || 0) - (item.returnedQty || 0);
  const amount = item.price * effectiveQty;
  return Math.floor(amount * 0.01);
};

const calcReturnedItemPoints = (item: OrderItem) => {
  const refundedAmount = item.price * (item.returnedQty || 0);
  return Math.floor(refundedAmount * 0.01);
};

const mockOrders: Order[] = [
  // Online order example (all good)
  {
    id: "110000001",
    date: "2023-06-18",
    status: "Delivery Completed",
    points: 0,
    items: [
      { id: "a1", name: "Hộp Đựng Thực Phẩm Interlock, 1300ml, 107x185mm - LocknLock - INL402W", variant: "White", price: 129000, qty: 2, image: productImage },
      { id: "a2", name: "HAP731 Bình nước Pet L L 1 5L", variant: "Black", price: 459000, qty: 1, image: productImage }
    ],
    total: 717000
  },
  // Online order with partial return: one of the items returned
  {
    id: "125125613",
    date: "2023-06-20",
    status: "Partial Return",
    points: 0,
    items: [
      { id: "3", name: "Hộp Thủy Tinh LocknLock Rose Glass 320ml Màu Anh Đào - LLG246", variant: "Clear", price: 49000, qty: 4, image: productImage, returnedQty: 2 },
      { id: "4", name: "Bình đựng nước nhựa để bàn ăn 1.5L Màu trắng HAP731", variant: "Blue", price: 559000, qty: 1, image: productImage }
    ],
    // total reflects the amount after refund (only kept items counted)
    total: 49_000 * 2 + 559_000,
    returnType: "partial_online",
    refundAmount: 49_000 * 2
  },
  // Offline order with full return at store: cancelled, points deducted
  {
    id: "123453663",
    date: "2023-06-20",
    store: "Crescent Mall - Quận 7, TPHCM",
    status: "Returned",
    points: 0,
    items: [
      { id: "1", name: "Bình nước 2.1L LocknLock, 2 Màu (Xanh Dương, Xanh Lá) - P-00052", variant: "2.1L", price: 399000, qty: 1, image: productImage },
      { id: "2", name: "Hộp Đựng Thực Phẩm Interlock, 1300ml, 107x185mm - LocknLock - INL402W", variant: "1300ml", price: 139000, qty: 2, image: productImage }
    ],
    total: 0,
    returnType: "full_offline",
    pointsDeducted: Math.floor((399000 * 1 + 139000 * 2) * 0.01)
  },
  // Online order fully cancelled: deduct loyalty points
  {
    id: "130000009",
    date: "2023-06-22",
    status: "Returned",
    points: 0,
    items: [
      { id: "b1", name: "HAP731 Bình nước Pet L L 1 5L", variant: "Silver", price: 329000, qty: 1, image: productImage },
      { id: "b2", name: "Hộp Thủy Tinh LocknLock Rose Glass 320ml Màu Anh Đào - LLG246", variant: "Clear", price: 99000, qty: 2, image: productImage }
    ],
    total: 0,
    returnType: "cancelled_online",
    refundAmount: 329000 + 99000 * 2,
    pointsDeducted: Math.floor((329000 + 99000 * 2) * 0.01)
  },
  // Online partial return with remaining quantity still returnable
  {
    id: "140000777",
    date: "2023-06-25",
    status: "Partial Return",
    points: 0,
    items: [
      { id: "c1", name: "Hộp Thủy Tinh LocknLock Rose Glass 320ml Màu Anh Đào - LLG246", variant: "Clear", price: 59000, qty: 4, returnedQty: 2, image: productImage },
      { id: "c2", name: "HAP731 Bình nước Pet L L 1 5L", variant: "White", price: 459000, qty: 1, image: productImage }
    ],
    total: 59_000 * 2 + 459_000,
    returnType: "partial_online",
    refundAmount: 59_000 * 2
  }
];

const OrderCard = ({ order }: { order: Order }) => {
  const isOffline = Boolean(order.store);
  // Calculate points for the order (earned on kept items)
  const earnedPoints = order.items.reduce((sum, it) => sum + calcItemPoints(it), 0);
  const refundedPoints = order.items.reduce((sum, it) => sum + calcReturnedItemPoints(it), 0);

  return (
    <Card className="p-4 mb-4 rounded-xl border border-black">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">#{order.id}</span>
          {order.status === "Cancelled" || order.returnType === "full_offline" || order.returnType === "cancelled_online" ? (
            <Badge variant="destructive" className="rounded-full px-2 py-0 h-5 text-[10px]">-{order.pointsDeducted || refundedPoints}P</Badge>
          ) : (
            <Badge className="rounded-full px-2 py-0 h-5 text-[10px] bg-blue-50 text-blue-600 border border-blue-200">+{earnedPoints}P</Badge>
          )}
        </div>
        {!isOffline && (
          <button className="text-xs text-primary flex items-center gap-1">View Details <ChevronRight className="w-3 h-3" /></button>
        )}
      </div>

      <div className="text-[11px] text-muted-foreground mt-3 space-y-1">
        <p>{new Date(order.date).toLocaleDateString("vi-VN")}</p>
        <p className="inline-flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> {order.status}</p>
        {order.store && <p>Store: {order.store}</p>}
      </div>

      <div className="mt-4 space-y-4">
        {order.items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-tight line-clamp-2">{item.name}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{item.variant}</p>
              <p className="text-sm mt-2">{formatCurrency(item.price)} <span className="text-muted-foreground">/ {item.qty}ea</span></p>
              {order.returnType === "partial_online" && item.returnedQty ? (
                <div className="mt-1 flex items-center gap-2">
                  <Badge variant="destructive" className="h-5 px-2 text-[10px] rounded-full">Returned</Badge>
                  <span className="text-[11px] text-muted-foreground">Refunded {formatCurrency(item.price * item.returnedQty)} - {calcReturnedItemPoints(item)}P</span>
                </div>
              ) : null}
              {(!item.returnedQty || item.returnedQty < (item.qty || 0)) && (
                <div className="mt-1 flex items-center gap-2">
                  <Badge className="h-5 px-2 text-[10px] rounded-full bg-blue-50 text-blue-600 border border-blue-200">+{calcItemPoints(item)}P</Badge>
                </div>
              )}
              {!isOffline && order.status !== "Returned" && (
                (() => {
                  const remaining = (item.qty || 0) - (item.returnedQty || 0);
                  if (remaining <= 0) return null;
                  return (
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="h-8 rounded-lg text-xs">Return Request</Button>
                        <Button variant="outline" size="sm" className="h-8 rounded-lg text-xs">Exchange Request</Button>
                      </div>
                      {item.returnedQty ? (
                        <span className="text-[11px] text-muted-foreground">Remaining eligible: {remaining}</span>
                      ) : null}
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="text-sm">Total Amount</span>
        <span className="text-sm font-semibold text-destructive">{formatCurrency(order.total)}</span>
      </div>

      {order.returnType === "partial_online" && (
        <Card className="p-3 mt-3 bg-muted/40 border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-sm">Refund Amount</span>
            <span className="font-medium">{formatCurrency(order.refundAmount || 0)}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-sm">Refund Points</span>
            <span className="font-medium">-{refundedPoints}P</span>
          </div>
        </Card>
      )}

      {!isOffline && order.returnType !== "partial_online" && order.status !== "Cancelled" && (
        <div className="grid grid-cols-2 gap-3 mt-4">
          <Button variant="outline" className="rounded-lg text-xs h-9">Write a Review</Button>
          <Button className="rounded-lg text-xs h-9">Shipment Tracking</Button>
        </div>
      )}

      {isOffline && order.returnType === "full_offline" && null}

      {!isOffline && order.status === "Cancelled" && (
        <div className="mt-3 space-y-2">
          <Card className="p-3 bg-muted/40 border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-sm">Refund Amount</span>
              <span className="font-medium">{formatCurrency(order.refundAmount || 0)}</span>
            </div>
          </Card>
        </div>
      )}
    </Card>
  );
};

const OrderHistory = () => {
  const [search, setSearch] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]); // "Offline" | "Online"
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [tmpStatuses, setTmpStatuses] = useState<string[]>([]);
  const [tmpChannels, setTmpChannels] = useState<string[]>([]);
  const [tmpStartDate, setTmpStartDate] = useState<string>("");
  const [tmpEndDate, setTmpEndDate] = useState<string>("");

  const statusOptions = [
    "Completed",
    "Shipping",
    "Prepare Product",
    "Returned",
    "Partial Return",
    "Other"
  ];
  const channelOptions = ["Offline", "Online"];

  const filteredOrders = useMemo(() => {
    return mockOrders.filter((o) => {
      // Channel filter
      if (selectedChannels.length) {
        const isOffline = Boolean(o.store);
        if (isOffline && !selectedChannels.includes("Offline")) return false;
        if (!isOffline && !selectedChannels.includes("Online")) return false;
      }
      // Status filter (map Delivery Completed -> Completed)
      const normalizedStatus = o.status === "Delivery Completed" ? "Completed" : o.status;
      if (selectedStatuses.length && !selectedStatuses.includes(normalizedStatus)) return false;
      // Date range filter
      if (startDate && new Date(o.date) < new Date(startDate)) return false;
      if (endDate && new Date(o.date) > new Date(endDate)) return false;
      // Search across id and item names
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const inId = o.id.toLowerCase().includes(q);
        const inItems = o.items.some((it) => it.name.toLowerCase().includes(q));
        if (!inId && !inItems) return false;
      }
      return true;
    });
  }, [search, selectedChannels, selectedStatuses, startDate, endDate]);

  const clearAllFilters = () => {
    setSelectedChannels([]);
    setSelectedStatuses([]);
    setStartDate("");
    setEndDate("");
  };
  const initTempFromApplied = () => {
    setTmpStatuses(selectedStatuses);
    setTmpChannels(selectedChannels);
    setTmpStartDate(startDate);
    setTmpEndDate(endDate);
  };
  const applyTempToApplied = () => {
    setSelectedStatuses(tmpStatuses);
    setSelectedChannels(tmpChannels);
    setStartDate(tmpStartDate);
    setEndDate(tmpEndDate);
    setIsFilterOpen(false);
  };
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">ORDER HISTORY</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-4 pb-24">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Please enter a keyword"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 rounded-lg border border-black font-medium"
            />
          </div>
          <Dialog open={isFilterOpen} onOpenChange={(open) => { setIsFilterOpen(open); if (open) initTempFromApplied(); }}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-lg border border-black"><Filter className="w-4 h-4" /></Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Filter Selection</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Date Range</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <p className="text-xs text-muted-foreground mb-1">Start Date</p>
                      <Input type="date" value={tmpStartDate} onChange={(e) => setTmpStartDate(e.target.value)} className="pr-10" />
                      <Calendar className="w-4 h-4 text-muted-foreground absolute right-3 bottom-3" />
                    </div>
                    <div className="relative">
                      <p className="text-xs text-muted-foreground mb-1">End Date</p>
                      <Input type="date" value={tmpEndDate} onChange={(e) => setTmpEndDate(e.target.value)} className="pr-10" />
                      <Calendar className="w-4 h-4 text-muted-foreground absolute right-3 bottom-3" />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Order Status</p>
                  <div className="grid grid-cols-1 gap-2">
                    {statusOptions.map((s) => (
                      <label key={s} className="flex items-center gap-2 text-sm">
                        <Checkbox
                          checked={tmpStatuses.includes(s)}
                          onCheckedChange={(v) => {
                            const checked = Boolean(v);
                            setTmpStatuses((prev) => checked ? [...prev, s] : prev.filter((x) => x !== s));
                          }}
                        />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Purchase Channel</p>
                  <div className="grid grid-cols-1 gap-2">
                    {channelOptions.map((c) => (
                      <label key={c} className="flex items-center gap-2 text-sm">
                        <Checkbox
                          checked={tmpChannels.includes(c)}
                          onCheckedChange={(v) => {
                            const checked = Boolean(v);
                            setTmpChannels((prev) => checked ? [...prev, c] : prev.filter((x) => x !== c));
                          }}
                        />
                        {c}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button variant="outline" onClick={() => { setTmpStatuses([]); setTmpChannels([]); setTmpStartDate(""); setTmpEndDate(""); }} className="rounded-lg h-11 px-6">Reset</Button>
                  <Button onClick={applyTempToApplied} className="rounded-lg h-11 px-6">Apply</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {(selectedStatuses.length || selectedChannels.length || startDate || endDate) ? (
          <div className="flex flex-wrap gap-2 mt-3">
            {startDate || endDate ? (
              <Badge className="rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                {startDate || '…'} - {endDate || '…'}
              </Badge>
            ) : null}
            {selectedStatuses.map((s) => (
              <Badge key={s} className="rounded-full bg-blue-50 text-blue-600 border border-blue-200 flex items-center gap-1">
                {s}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedStatuses((prev) => prev.filter((x) => x !== s))} />
              </Badge>
            ))}
            {selectedChannels.map((c) => (
              <Badge key={c} className="rounded-full bg-blue-50 text-blue-600 border border-blue-200 flex items-center gap-1">
                {c}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedChannels((prev) => prev.filter((x) => x !== c))} />
              </Badge>
            ))}
            <button className="text-xs text-muted-foreground underline" onClick={clearAllFilters}>Clear all</button>
          </div>
        ) : null}

        <div className="mt-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </main>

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

export default OrderHistory;


