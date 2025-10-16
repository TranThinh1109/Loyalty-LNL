export type Voucher = {
  id: string;
  type: "ORDER" | "SHIPPING" | "GIFT";
  title: string;
  name?: string;
  description: string;
  extra?: string;
  expiration: string;
  usage: string;
  percentText?: string;
  barcode: string;
  pointsCost?: number;
};

export const ownedVouchers: Voucher[] = [
  {
    id: "1",
    type: "ORDER",
    title: "Giảm ₫200,000",
    description: "Can be used both Online & Store",
    extra: "Minimum spend ₫1,200,000. First time sign-up",
    expiration: "~31/10/25",
    usage: "View items",
    percentText: "99x",
    barcode: "2024100100200",
  },
  {
    id: "2",
    type: "SHIPPING",
    title: "Free Shipping",
    description: "Can be used Online",
    extra: "Minimum spend ₫1,200,000. First time sign-up",
    expiration: "~31/10/25",
    usage: "View items",
    percentText: "99x",
    barcode: "2024100100200",
  },
  {
    id: "3",
    type: "GIFT",
    title: "Product Name...",
    description: "Collect in Store or Include with Order",
    extra: "One gift per order. Minimum spend ₫1,200,000",
    expiration: "~31/10/25",
    usage: "View items",
    percentText: "99x",
    barcode: "2024100100200",
  },
  {
    id: "4",
    type: "ORDER",
    title: "₫150,000 Off",
    description: "Online only",
    extra: "Min spend ₫900,000",
    expiration: "~15/11/25",
    usage: "View items",
    barcode: "2024111500150",
  },
  {
    id: "5",
    type: "SHIPPING",
    title: "50% Shipping Discount",
    description: "Capped at ₫25,000",
    extra: "For standard shipping",
    expiration: "~20/11/25",
    usage: "View items",
    barcode: "2024112000500",
  },
  {
    id: "6",
    type: "ORDER",
    title: "₫80,000 Off",
    description: "Store & Online",
    extra: "Min spend ₫600,000",
    expiration: "~30/11/25",
    usage: "View items",
    barcode: "2024113000080",
  },
  {
    id: "7",
    type: "GIFT",
    title: "LocknLock Bottle Gift",
    description: "Include with order",
    extra: "Orders over ₫1,500,000",
    expiration: "~30/11/25",
    usage: "View items",
    barcode: "2024113000007",
  },
  {
    id: "8",
    type: "ORDER",
    title: "10% Off",
    description: "Up to ₫100,000",
    extra: "Min spend ₫500,000",
    expiration: "~05/12/25",
    usage: "View items",
    barcode: "2024120500010",
  },
];

export const redemptionVouchers: Voucher[] = [
  {
    id: "r1",
    type: "ORDER",
    title: "₫100,000 Discount",
    name: "Order Discount Special",
    description: "Apply on orders over ₫800,000",
    extra: "Online & Store",
    expiration: "~30/11/25",
    usage: "Eligible items",
    barcode: "2024113000100",
    pointsCost: 500,
  },
  {
    id: "r2",
    type: "SHIPPING",
    title: "Free Shipping",
    name: "Delivery Free Pass",
    description: "Nationwide standard shipping",
    extra: "Single-use voucher",
    expiration: "~30/11/25",
    usage: "Eligible items",
    barcode: "2024113000101",
    pointsCost: 800,
  },
  {
    id: "r3",
    type: "GIFT",
    title: "Gift Product",
    name: "Gift Bundle Promo",
    description: "Include with order",
    extra: "While stocks last",
    expiration: "~30/11/25",
    usage: "Eligible items",
    barcode: "2024113000102",
    pointsCost: 1200,
  },
  {
    id: "r4",
    type: "ORDER",
    title: "5% OFF (max ₫180,000)",
    name: "Beverageware Event Sale",
    description: "Discount for purchases over ₫1,289,000 VND",
    extra: "EVENT",
    expiration: "~24/02/16",
    usage: "",
    barcode: "2024021600005",
    pointsCost: 500,
  },
  {
    id: "r5",
    type: "ORDER",
    title: "7% OFF (max ₫220,000)",
    name: "Cookware Spring Event",
    description: "On selected cookware category",
    extra: "EVENT",
    expiration: "~24/03/30",
    usage: "",
    barcode: "2024033000007",
    pointsCost: 900,
  },
  {
    id: "r6",
    type: "ORDER",
    title: "Test Redeem – 10,000P",
    name: "SPECIAL SALE on Beverageware",
    description: "Use to test insufficient points notification",
    extra: "EVENT",
    expiration: "~31/12/25",
    usage: "",
    barcode: "2025123100000",
    pointsCost: 10000,
  },
  {
    id: "r7",
    type: "ORDER",
    title: "Test Redeem – 1P",
    name: "One-Point Surprise",
    description: "Use to test success notification",
    extra: "EVENT",
    expiration: "~31/12/25",
    usage: "",
    barcode: "2025123100001",
    pointsCost: 1,
  },
];

export const totalVoucherCount = ownedVouchers.length + redemptionVouchers.length;


