import { ArrowLeft, Menu, Coins, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import productImage from "@/assets/product-bottles.jpg";

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  deliveryDate: string;
  pointsReward: number;
}

const Reviews = () => {
  // Mock data - in real app this would come from API
  const productsToReview: Product[] = [
    {
      id: "1",
      name: "Miếng dán treo tranh Command™ 17206 - 2 màu (Trắng, Đen) - Chịu lực 7.2 kg - 8 miếng/vỉ",
      image: productImage,
      price: 1756000,
      deliveryDate: "2025-10-01", // Still has days left
      pointsReward: 200,
    },
    {
      id: "2",
      name: "Bình nước nhựa thể thao LocknLock 1.05L có ống hút - 3 màu - ABF926",
      image: productImage,
      price: 1756000,
      deliveryDate: "2024-02-16", // Expired
      pointsReward: 200,
    },
    {
      id: "3",
      name: "Bình nước nhựa thể thao LocknLock 1.05L có ống hút - 3 màu - ABF926",
      image: productImage,
      price: 1756000,
      deliveryDate: "2025-09-20", // Still has days left
      pointsReward: 200,
    },
  ];

  const writtenReviews: Product[] = [
    {
      id: "4",
      name: "Bình nước nhựa thể thao LocknLock 1.05L có ống hút - 3 màu - ABF926",
      image: productImage,
      price: 1756000,
      deliveryDate: "2024-01-10",
      pointsReward: 200,
    },
  ];

  const calculateDaysLeft = (deliveryDate: string) => {
    const delivery = new Date(deliveryDate);
    const deadline = new Date(delivery);
    deadline.setDate(deadline.getDate() + 30);
    
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays > 0 ? diffDays : 0;
  };

  const ProductCard = ({ product, showReviewButton = true }: { product: Product; showReviewButton?: boolean }) => {
    const daysLeft = calculateDaysLeft(product.deliveryDate);
    const isExpired = daysLeft === 0;

    return (
      <Card className="p-4 mb-4 rounded-xl">
        <div className="flex gap-3">
          {/* Product Image - Left aligned */}
          <div className="flex-shrink-0">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
          </div>

          {/* Product Info - Constrained to image width */}
          <div className="flex-1 flex flex-col justify-between min-w-0">
            <div className="space-y-1">
              {/* Product Name */}
              <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-tight">
                {product.name}
              </h3>
              
              {/* Delivery Date */}
              <p className="text-xs text-muted-foreground">
                Delivery date: {new Date(product.deliveryDate).toLocaleDateString('vi-VN')}
              </p>
              
              {/* Days Left - Only show if not expired and showReviewButton is true */}
              {showReviewButton && !isExpired && (
                <div className="flex items-center gap-1">
                  <p className="text-xs text-muted-foreground">
                    Chỉ còn <span className="font-semibold text-primary">{daysLeft} ngày</span> để nhận xu thưởng
                  </p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs max-w-xs">Đánh giá trong vòng 30 ngày kể từ ngày nhận hàng để nhận xu thưởng</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              )}
            </div>

            {/* Review Button - Aligned to the right and vertically centered */}
            {showReviewButton && (
              <div className="flex justify-end items-center mt-5">
                {isExpired ? (
                  <Button 
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg text-[11px] font-medium px-3 h-7 whitespace-nowrap"
                  >
                    Write a Review
                  </Button>
                ) : (
                  <Button 
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg text-[11px] font-medium px-3 h-7 whitespace-nowrap flex items-center gap-1"
                  >
                    <Coins className="w-3 h-3" />
                    Review to get {product.pointsReward}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Review</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
        <Tabs defaultValue="to-write" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="to-write">
              Reviews You Can Write ({productsToReview.length})
            </TabsTrigger>
            <TabsTrigger value="written">
              Written Reviews ({writtenReviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="to-write" className="mt-4">
            {productsToReview.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            
            <p className="text-xs text-muted-foreground text-center mt-6 px-4 leading-relaxed">
              Reviews containing irrelevant photos/videos or those that may cause discomfort to others may be deleted without notice.
            </p>
          </TabsContent>

          <TabsContent value="written" className="mt-4">
            {writtenReviews.map((product) => (
              <ProductCard key={product.id} product={product} showReviewButton={false} />
            ))}
            
            <p className="text-xs text-muted-foreground text-center mt-6 px-4 leading-relaxed">
              Reviews containing irrelevant photos/videos or those that may cause discomfort to others may be deleted without notice.
            </p>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Navigation */}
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

export default Reviews;
