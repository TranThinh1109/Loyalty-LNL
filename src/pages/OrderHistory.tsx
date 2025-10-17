import { ArrowLeft, Menu, Filter, Search, ChevronRight, Truck, X, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import productImage from "@/assets/product-bottles.jpg";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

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
  pointsUsedAtPayment?: number; // points user used when paying
  // Store order details
  subtotal?: number; // subtotal of all products
  discountCode?: string; // discount code applied
  discountAmount?: number; // discount amount
  pointsApplied?: number; // points applied at payment
  finalTotal?: number; // final amount user paid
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

const computeRefundTotal = (order: Order) => {
  if (order.returnType === "partial_online") {
    if (typeof order.refundAmount === "number") return order.refundAmount;
    return order.items.reduce((sum, it) => sum + (it.price * (it.returnedQty || 0)), 0);
  }
  if (order.returnType === "full_offline" || order.returnType === "cancelled_online") {
    if (typeof order.refundAmount === "number") return order.refundAmount;
    // For full returns at POS, return the actual amount customer paid (finalTotal)
    if (order.returnType === "full_offline" && order.finalTotal) {
      return order.finalTotal;
    }
    return order.items.reduce((sum, it) => sum + (it.price * (it.qty || 0)), 0);
  }
  return 0;
};

// Calculate proportional discount for each item
const calculateProportionalDiscount = (item: OrderItem, order: Order) => {
  if (!order.discountAmount || !order.subtotal) return 0;
  const itemSubtotal = item.price * item.qty;
  const proportion = itemSubtotal / order.subtotal;
  return Math.round(order.discountAmount * proportion);
};

// Calculate proportional points for each item
const calculateProportionalPoints = (item: OrderItem, order: Order) => {
  if (!order.pointsApplied || !order.subtotal) return 0;
  const itemSubtotal = item.price * item.qty;
  const proportion = itemSubtotal / order.subtotal;
  return Math.round(order.pointsApplied * proportion);
};

// Calculate final return amount for each item (with proportional discounts)
const calculateItemReturnAmount = (item: OrderItem, order: Order) => {
  const itemSubtotal = item.price * item.qty;
  const proportionalDiscount = calculateProportionalDiscount(item, order);
  const proportionalPoints = calculateProportionalPoints(item, order);
  return itemSubtotal - proportionalDiscount - (proportionalPoints * 1000);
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
    total: 717000,
    pointsUsedAtPayment: 0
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
    // total is the original payment total (do not subtract refund)
    total: 49_000 * 4 + 559_000,
    returnType: "partial_online",
    refundAmount: 49_000 * 2,
    pointsUsedAtPayment: 1000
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
    total: 399000 * 1 + 139000 * 2,
    returnType: "full_offline",
    pointsDeducted: Math.floor((399000 * 1 + 139000 * 2) * 0.01),
    pointsUsedAtPayment: 0,
    // Store order details
    subtotal: 399000 * 1 + 139000 * 2,
    discountCode: "SUMMER2023",
    discountAmount: 50000,
    pointsApplied: 20,
    finalTotal: 399000 * 1 + 139000 * 2 - 50000 - 20000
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
    total: 329000 + 99000 * 2,
    returnType: "cancelled_online",
    refundAmount: 329000 + 99000 * 2,
    pointsDeducted: Math.floor((329000 + 99000 * 2) * 0.01),
    pointsUsedAtPayment: 500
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
    total: 59_000 * 4 + 459_000,
    returnType: "partial_online",
    refundAmount: 59_000 * 2,
    pointsUsedAtPayment: 2000
  },
  // Store order (completed) - shows detailed payment breakdown
  {
    id: "150000123",
    date: "2023-06-28",
    store: "Vincom Center - Quận 1, TPHCM",
    status: "Completed",
    points: 0,
    items: [
      { id: "d1", name: "Hộp Đựng Thực Phẩm Interlock, 1300ml, 107x185mm - LocknLock - INL402W", variant: "White", price: 129000, qty: 3, image: productImage },
      { id: "d2", name: "Bình nước 2.1L LocknLock, 2 Màu (Xanh Dương, Xanh Lá) - P-00052", variant: "2.1L", price: 399000, qty: 1, image: productImage }
    ],
    total: 129000 * 3 + 399000,
    // Store order details
    subtotal: 129000 * 3 + 399000,
    discountCode: "WELCOME10",
    discountAmount: 78600,
    pointsApplied: 50,
    finalTotal: 129000 * 3 + 399000 - 78600 - 50000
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

      <div className="mt-3 space-y-1">
        <p className="text-sm text-foreground font-medium">{new Date(order.date).toLocaleDateString("vi-VN")}</p>
        <p className="text-sm text-foreground font-medium inline-flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> {order.status}</p>
        {order.store && <p className="text-sm text-foreground font-medium">Store: {order.store}</p>}
      </div>

      <div className="mt-4 space-y-4">
        {order.items.map((item, idx) => (
          <div key={item.id} className={`flex gap-3 ${idx > 0 ? 'pt-4 border-t border-border' : ''}`}>
            <img src={item.image} alt={item.name} className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-none flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium leading-tight md:line-clamp-2">{item.name}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{item.variant}</p>
              <p className="text-sm mt-2">{formatCurrency(item.price)} <span className="text-muted-foreground">/ {item.qty}ea</span></p>
              {order.returnType === "partial_online" && item.returnedQty ? (
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="destructive" className="h-5 px-2 text-[10px] rounded-full min-w-[80px] justify-center">Returned</Badge>
                </div>
              ) : null}
              {(!item.returnedQty || item.returnedQty < (item.qty || 0)) && (
                <div className="mt-1 flex items-center gap-2">
                  <Badge className="h-5 px-2 text-[10px] rounded-full bg-blue-50 text-blue-600 border border-blue-200 min-w-[80px] justify-center">+{calcItemPoints(item)}P</Badge>
                </div>
              )}
              {!isOffline && order.status !== "Returned" && (
                (() => {
                  const remaining = (item.qty || 0) - (item.returnedQty || 0);
                  if (remaining <= 0) return null;
                  return (
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="h-8 rounded-none text-xs min-w-[120px]">Return Request</Button>
                        <Button variant="outline" size="sm" className="h-8 rounded-none text-xs min-w-[120px]">Exchange Request</Button>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Store order payment details */}
      {isOffline && order.subtotal && (
        <Card className="p-3 mt-4 bg-muted/40 border">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discountCode && order.discountAmount && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Discount Code ({order.discountCode})</span>
                <span className="font-medium text-green-600">-{formatCurrency(order.discountAmount)}</span>
              </div>
            )}
            {order.pointsApplied && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Points Applied</span>
                <div className="flex items-center gap-1">
                  <img src="/Point.png" alt="Points" className="w-4 h-4" />
                  <span className="font-medium text-blue-600">-{order.pointsApplied}P</span>
                </div>
              </div>
            )}
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Total</span>
                <span className="text-destructive">{formatCurrency(order.finalTotal || order.total)}</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Show total amount for online orders */}
      {!isOffline && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="text-sm">Total Amount</span>
          <span className="text-sm font-semibold text-destructive">{formatCurrency(order.total)}</span>
        </div>
      )}

      {(order.returnType === "partial_online" || order.returnType === "full_offline" || order.returnType === "cancelled_online") && (
        <Card className="p-3 mt-3 bg-muted/40 border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium">Returned Items</p>
            <span className="text-[11px] text-foreground font-medium">Total</span>
          </div>
          <div className="space-y-2">
            {order.returnType === "partial_online"
              ? order.items.filter(it => it.returnedQty).map((it) => (
                  <div key={it.id} className="flex items-center justify-between text-sm">
                    <span className="line-clamp-1 pr-2">{it.name}</span>
                    <div className="flex items-center gap-6 whitespace-nowrap min-w-[220px] justify-end">
                      <span className="text-[11px] text-muted-foreground">{it.returnedQty} × {formatCurrency(it.price)}</span>
                      <span className="font-medium text-right">{formatCurrency((it.returnedQty || 0) * it.price)}</span>
                    </div>
                  </div>
                ))
              : order.items.map((it) => {
                  // For full offline returns, show final return amount with discounts already applied
                  if (order.returnType === "full_offline" && order.discountAmount && order.pointsApplied) {
                    const finalAmount = calculateItemReturnAmount(it, order);
                    
                    return (
                      <div key={it.id} className="flex items-center justify-between text-sm">
                        <span className="line-clamp-1 pr-2">{it.name}</span>
                        <div className="flex items-center gap-6 whitespace-nowrap min-w-[220px] justify-end">
                          <span className="text-[11px] text-muted-foreground">{it.qty} × {formatCurrency(it.price)}</span>
                          <span className="font-medium text-right">{formatCurrency(finalAmount)}</span>
                        </div>
                      </div>
                    );
                  }
                  
                  // Default display for other cases
                  return (
                    <div key={it.id} className="flex items-center justify-between text-sm">
                      <span className="line-clamp-1 pr-2">{it.name}</span>
                      <div className="flex items-center gap-6 whitespace-nowrap min-w-[220px] justify-end">
                        <span className="text-[11px] text-muted-foreground">{it.qty} × {formatCurrency(it.price)}</span>
                        <span className="font-medium text-right">{formatCurrency((it.qty || 0) * it.price)}</span>
                      </div>
                    </div>
                  );
                })}
          </div>
          <div className="flex items-center justify-between text-sm mt-3 pt-2 border-t border-border">
            <span className="text-sm">Total Refund</span>
            <span className="font-semibold text-destructive">{formatCurrency(computeRefundTotal(order))}</span>
          </div>
          {order.pointsUsedAtPayment ? (
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-sm">Total Point Refund</span>
              <div className="flex items-center gap-1">
                <img src="/Point.png" alt="Points" className="w-4 h-4" />
                <span className="font-medium">{order.pointsUsedAtPayment}P</span>
              </div>
            </div>
          ) : null}
          {order.returnType === "full_offline" && order.pointsApplied ? (
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-sm">Total Point Refund</span>
              <div className="flex items-center gap-1">
                <img src="/Point.png" alt="Points" className="w-4 h-4" />
                <span className="font-medium">{order.pointsApplied}P</span>
              </div>
            </div>
          ) : null}
        </Card>
      )}

      {/* Hide for any returned orders (partial or full) */}
      {!isOffline && order.status !== "Returned" && order.returnType !== "partial_online" && order.returnType !== "cancelled_online" && (
        <div className="grid grid-cols-2 gap-3 mt-4">
          <Button variant="outline" className="rounded-none text-xs h-9">Write a Review</Button>
          <Button className="rounded-none text-xs h-9">Shipment Tracking</Button>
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
  const navigate = useNavigate();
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

  // Refs to trigger native date pickers via the calendar icons
  const startDateInputRef = useRef<HTMLInputElement>(null);
  const endDateInputRef = useRef<HTMLInputElement>(null);

  // Live validation for temporary date range
  const todayStr = new Date().toISOString().split('T')[0];
  const tmpEndAfterToday = Boolean(tmpEndDate && tmpEndDate > todayStr);
  const tmpStartAfterEnd = Boolean(tmpStartDate && tmpEndDate && tmpStartDate > tmpEndDate);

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
    // Enforce date rules before applying
    const todayStr = new Date().toISOString().split('T')[0];
    let nextStart = tmpStartDate;
    let nextEnd = tmpEndDate;
    if (nextEnd && nextEnd > todayStr) nextEnd = todayStr; // end date cannot exceed today
    if (nextStart && nextEnd && nextStart > nextEnd) {
      // if invalid, clamp start to end
      nextStart = nextEnd;
    }

    setSelectedStatuses(tmpStatuses);
    setSelectedChannels(tmpChannels);
    setStartDate(nextStart);
    setEndDate(nextEnd);
    setIsFilterOpen(false);
  };
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-secondary rounded-none transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">ORDER HISTORY</h1>
          <button className="p-2 hover:bg-secondary rounded-none transition-colors">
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
              className="pl-9 h-10 rounded-none border border-black font-medium"
            />
          </div>
          <Dialog open={isFilterOpen} onOpenChange={(open) => { setIsFilterOpen(open); if (open) initTempFromApplied(); }}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-none border border-black"><Filter className="w-4 h-4" /></Button>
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
                      <Input
                        ref={startDateInputRef}
                        type="date"
                        value={tmpStartDate}
                        onChange={(e) => setTmpStartDate(e.target.value)}
                        className={`pr-10 [&::-webkit-calendar-picker-indicator]:hidden ${tmpStartAfterEnd ? 'border-destructive' : ''}`}
                        max={tmpEndDate || todayStr}
                        aria-invalid={tmpStartAfterEnd}
                      />
                      <Calendar
                        className="w-4 h-4 text-muted-foreground absolute right-3 bottom-3 cursor-pointer"
                        onClick={() => {
                          const el = startDateInputRef.current as any;
                          if (el?.showPicker) el.showPicker(); else startDateInputRef.current?.focus();
                        }}
                      />
                      {tmpStartAfterEnd && (
                        <p className="mt-1 text-[11px] text-destructive">Start date cannot be after end date.</p>
                      )}
                    </div>
                    <div className="relative">
                      <p className="text-xs text-muted-foreground mb-1">End Date</p>
                      <Input
                        ref={endDateInputRef}
                        type="date"
                        value={tmpEndDate}
                        onChange={(e) => setTmpEndDate(e.target.value)}
                        className={`pr-10 [&::-webkit-calendar-picker-indicator]:hidden ${(tmpEndAfterToday || tmpStartAfterEnd) ? 'border-destructive' : ''}`}
                        min={tmpStartDate || undefined}
                        max={todayStr}
                        aria-invalid={tmpEndAfterToday || tmpStartAfterEnd}
                      />
                      <Calendar
                        className="w-4 h-4 text-muted-foreground absolute right-3 bottom-3 cursor-pointer"
                        onClick={() => {
                          const el = endDateInputRef.current as any;
                          if (el?.showPicker) el.showPicker(); else endDateInputRef.current?.focus();
                        }}
                      />
                      {tmpEndAfterToday && (
                        <p className="mt-1 text-[11px] text-destructive">End date cannot be in the future.</p>
                      )}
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
                  <Button variant="outline" onClick={() => { setTmpStatuses([]); setTmpChannels([]); setTmpStartDate(""); setTmpEndDate(""); }} className="rounded-none h-11 px-6">Reset</Button>
                  <Button onClick={applyTempToApplied} disabled={tmpEndAfterToday || tmpStartAfterEnd} className="rounded-none h-11 px-6">Apply</Button>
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
            <div className="w-10 h-10 mx-auto bg-secondary rounded-none mb-1"></div>
            <span className="text-xs text-muted-foreground">Search</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-none mb-1"></div>
            <span className="text-xs text-muted-foreground">Cart</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-none mb-1"></div>
            <span className="text-xs text-muted-foreground">HOME</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-secondary rounded-none mb-1"></div>
            <span className="text-xs text-muted-foreground">History</span>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto bg-primary rounded-none mb-1"></div>
            <span className="text-xs text-primary font-medium">My</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default OrderHistory;


