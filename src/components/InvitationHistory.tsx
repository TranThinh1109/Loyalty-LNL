import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Package } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface Invitation {
  id: string;
  name: string;
  avatar: string;
  orderId?: string;
  location?: string;
  type: "pos" | "online" | "pending";
  status: "success" | "pending";
  points: number;
  date?: string;
}

const mockInvitations: Invitation[] = [
  {
    id: "1",
    name: "Nguyen Minh Anh",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Minh",
    orderId: "#1234567",
    location: "Crescent Mall, Quận 7, TP.HCM",
    type: "pos",
    status: "success",
    points: 2000,
    date: "17:10, 23/09/2025"
  },
  {
    id: "2",
    name: "Tran Van Khanh",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Khanh",
    orderId: "#7654321",
    type: "online",
    status: "success",
    points: 2000,
    date: "14:30, 22/09/2025"
  },
  {
    id: "3",
    name: "Le Thi Hoa",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hoa",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "4",
    name: "Pham Duc Minh",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Duc",
    orderId: "#8888888",
    location: "Vincom Center, Quận 1, TP.HCM",
    type: "pos",
    status: "success",
    points: 2000,
    date: "10:15, 20/09/2025"
  },
  {
    id: "5",
    name: "Hoang Thi Mai",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mai",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "6",
    name: "Vo Thanh Tung",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tung",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "7",
    name: "Dang Thi Lan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lan",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "8",
    name: "Bui Van Hai",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hai",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "9",
    name: "Trinh Thi Thu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Thu",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "10",
    name: "Ngo Van Phong",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Phong",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "11",
    name: "Luong Thi Hien",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hien",
    type: "pending",
    status: "pending",
    points: 2000,
  },
  {
    id: "12",
    name: "Ha Van Cuong",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Cuong",
    type: "pending",
    status: "pending",
    points: 2000,
  }
];

const InvitationHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Only count points from successful invitations
  const totalPoints = mockInvitations
    .filter(inv => inv.status === "success")
    .reduce((sum, inv) => sum + inv.points, 0);

  // Calculate pagination
  const totalPages = Math.ceil(mockInvitations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentInvitations = mockInvitations.slice(startIndex, endIndex);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">INVITATION HISTORY</h3>
        <span className="text-lg font-bold text-accent">TOTAL {totalPoints.toLocaleString()}P</span>
      </div>

      <div className="space-y-3 mb-6">
        {currentInvitations.map((invitation) => (
          <div 
            key={invitation.id}
            className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary/20">
                <AvatarImage src={invitation.avatar} alt={invitation.name} />
                <AvatarFallback>{invitation.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="font-semibold text-foreground text-sm">{invitation.name}</h4>
                  {invitation.status === "success" ? (
                    <Badge className="bg-success text-success-foreground ml-2">Success</Badge>
                  ) : (
                    <Badge variant="secondary" className="ml-2">Pending</Badge>
                  )}
                </div>

                {invitation.orderId && (
                  <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
                    {invitation.type === "pos" ? (
                      <ShoppingBag className="w-3.5 h-3.5" />
                    ) : (
                      <Package className="w-3.5 h-3.5" />
                    )}
                    <span className="font-medium">Order {invitation.orderId}</span>
                  </div>
                )}

                {invitation.location && (
                  <p className="text-xs text-muted-foreground mb-1">
                    Store: {invitation.location}
                  </p>
                )}

                {invitation.type === "online" && invitation.status === "success" && (
                  <p className="text-xs text-muted-foreground mb-1">
                    Đơn hàng đã vận chuyển thành công
                  </p>
                )}

                {invitation.type === "pending" && (
                  <div className="text-xs text-muted-foreground mb-1">
                    <p className="font-medium">Bạn của bạn chưa mua đơn hàng nào!</p>
                    <p>Khuyến khích họ mua ngay nhé</p>
                  </div>
                )}

                <div className="flex items-center justify-between mt-2">
                  {invitation.date && (
                    <span className="text-xs text-muted-foreground">{invitation.date}</span>
                  )}
                  <span className="text-sm font-bold text-accent ml-auto">
                    +{invitation.points.toLocaleString()}P
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            
            {[...Array(totalPages)].map((_, i) => (
              <PaginationItem key={i + 1}>
                <PaginationLink
                  onClick={() => setCurrentPage(i + 1)}
                  isActive={currentPage === i + 1}
                  className="cursor-pointer"
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
};

export default InvitationHistory;
