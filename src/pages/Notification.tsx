import { ArrowLeft, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";

const Notification = () => {
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      message: "You earned 300P from Email subscription. New balance: 1,250P.",
      date: "21/09/2025",
      isRead: false,
      type: "point_earned"
    },
    {
      id: 2,
      message: "Bạn của bạn đã mua đơn hàng đầu tiên, bạn được cộng 5,000P. New balance: 6,250P.",
      date: "20/09/2025",
      isRead: true,
      type: "referral_reward"
    },
    {
      id: 3,
      message: "Bạn vừa hoàn thành profile, bạn được cộng 300P. New balance: 6,550P.",
      date: "19/09/2025",
      isRead: false,
      type: "profile_completion"
    },
    {
      id: 4,
      message: "Đơn hàng của bạn đã được trả về kho, bạn bị trừ đi 1,200P. New balance: 5,350P.",
      date: "18/09/2025",
      isRead: true,
      type: "order_returned"
    },
    {
      id: 5,
      message: "You earned 500P from Purchase Order #1234567. New balance: 5,850P.",
      date: "17/09/2025",
      isRead: false,
      type: "point_earned"
    },
    {
      id: 6,
      message: "Bạn đã sử dụng 2,000P để mua sản phẩm. New balance: 3,850P.",
      date: "16/09/2025",
      isRead: true,
      type: "point_used"
    },
    {
      id: 7,
      message: "Bạn của bạn đã mua đơn hàng thứ 2, bạn được cộng 2,500P. New balance: 6,350P.",
      date: "15/09/2025",
      isRead: false,
      type: "referral_reward"
    },
    {
      id: 8,
      message: "Điểm của bạn sắp hết hạn vào 30/09/2025. Hãy sử dụng ngay!",
      date: "14/09/2025",
      isRead: true,
      type: "point_expiry"
    }
  ];

  const formatMessage = (message: string) => {
    // Bold the point amounts and new balance
    return message
      .replace(/(\d+,?\d*P)/g, '<strong class="font-bold text-orange-600">$1</strong>')
      .replace(/(New balance: \d+,?\d*P)/g, '<strong class="font-bold text-orange-600">$1</strong>');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Notification</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`p-4 ${
                notification.isRead 
                  ? 'bg-white' 
                  : 'bg-blue-50 border-blue-200'
              }`}
            >
              <div className="space-y-2">
                <p 
                  className="text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: formatMessage(notification.message) 
                  }}
                />
                <p className="text-xs text-gray-500">
                  {notification.date}
                </p>
              </div>
            </Card>
          ))}
        </div>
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

export default Notification;
