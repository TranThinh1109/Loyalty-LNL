import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TabsLayout from "./pages/TabsLayout";
import Reviews from "./pages/Reviews";
import Index from "./pages/Index";
import OrderHistory from "./pages/OrderHistory";
import PointHistory from "./pages/PointHistory";
import Membership from "./pages/Membership";
import Notification from "./pages/Notification";
import NotFound from "./pages/NotFound";
import Vouchers from "./pages/Vouchers";
import RedemptionStore from "./pages/RedemptionStore";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-center" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TabsLayout />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/referral" element={<Index />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/point-history" element={<PointHistory />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/vouchers" element={<Vouchers />} />
          <Route path="/redemption-store" element={<RedemptionStore />} />
          <Route path="/notification" element={<Notification />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
