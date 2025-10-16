import { ArrowLeft, Menu, Coins, HelpCircle, Filter, Package, Gift, Clock, Calendar, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState, useRef, useMemo } from "react";

const PointHistory = () => {
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Date validation - default to 1 month ago
  const today = new Date();
  const oneMonthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
  const defaultStartDate = oneMonthAgo.toISOString().split('T')[0];
  const defaultEndDate = today.toISOString().split('T')[0];
  
  const [startDate, setStartDate] = useState(defaultStartDate);
  const [endDate, setEndDate] = useState(defaultEndDate);
  const [selectedActionTypes, setSelectedActionTypes] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  const startDateInputRef = useRef<HTMLInputElement>(null);
  const endDateInputRef = useRef<HTMLInputElement>(null);

  // Date validation
  const isEndDateValid = endDate <= today.toISOString().split('T')[0];
  const isStartDateValid = startDate <= endDate;

  const allTransactions = [
    {
      id: 1,
      type: "Earned Points - Purchase Order",
      actionType: "purchase-order",
      icon: <Package className="w-5 h-5 text-blue-600" />,
      details: {
        order: "#1234567",
        store: "Cresent Mall - Quận 7, TP.HCM",
        date: "17:10, 23/09/2025",
        dateValue: "2025-09-23",
      },
      points: "+2000P",
      status: "Pending",
      pointColor: "text-green-600",
      statusColor: "text-orange-500",
    },
    {
      id: 2,
      type: "Redeemed Points - Purchase Order",
      actionType: "redeem-point",
      icon: <Package className="w-5 h-5 text-blue-600" />,
      details: {
        order: "#1234567",
        store: "Cresent Mall - Quận 7, TP.HCM",
        date: "17:10, 23/09/2025",
        dateValue: "2025-09-23",
      },
      points: "-2000P",
      status: "Success",
      pointColor: "text-red-600",
      statusColor: "text-green-600",
    },
    {
      id: 3,
      type: "Redeemed Points - Discount",
      actionType: "redeem-point",
      icon: <Gift className="w-5 h-5 text-blue-600" />,
      details: {
        voucher: "#1234567",
        store: "Cresent Mall - Quận 7, TP.HCM",
        date: "17:10, 23/09/2025",
        dateValue: "2025-09-23",
      },
      points: "-2000P",
      status: "Failed",
      pointColor: "text-red-600",
      statusColor: "text-red-600",
    },
    {
      id: 4,
      type: "Expired Point",
      actionType: "expire-point",
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      details: {
        date: "17:10, 23/09/2025",
        dateValue: "2025-09-23",
      },
      points: "-2000P",
      status: "Success",
      pointColor: "text-red-600",
      statusColor: "text-green-600",
    },
  ];

  // Filter transactions based on selected filters
  const filteredTransactions = useMemo(() => {
    return allTransactions.filter(transaction => {
      // Date filter
      const transactionDate = new Date(transaction.details.dateValue);
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      if (transactionDate < start || transactionDate > end) {
        return false;
      }

      // Action type filter
      if (selectedActionTypes.length > 0 && !selectedActionTypes.includes(transaction.actionType)) {
        return false;
      }

      // Status filter
      if (selectedStatuses.length > 0 && !selectedStatuses.includes(transaction.status)) {
        return false;
      }

      return true;
    });
  }, [startDate, endDate, selectedActionTypes, selectedStatuses]);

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
          <h1 className="text-lg font-bold text-foreground">LocknLock Point</h1>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Point Summary Banner */}
        <div className="relative mb-6">
          <Card className="p-6 bg-gradient-to-r from-purple-100 to-pink-100 border-purple-200">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-gray-800">Điểm của bạn</span>
                  <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">P</span>
                  </div>
                </div>
                <p className="text-4xl font-bold text-blue-600 mb-2">2,000 <span className="text-lg text-gray-800">Points</span></p>
                <p className="text-sm text-gray-700 mb-1">Điểm kiếm được trong năm 2025 sẽ hết hạn vào tháng 3 2026</p>
                <p className="text-sm text-gray-600">Use them now to avoid expiration!</p>
              </div>
              <div className="flex-shrink-0 ml-4">
                {/* LOCK&LOCK Logo with Pink Border */}
                <div className="relative">
                  <div className="w-24 h-24 bg-white rounded-lg shadow-lg border-2 border-pink-200 flex items-center justify-center p-2">
                    <img 
                      src="/lnl.png" 
                      alt="LOCK&LOCK" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-400 to-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                    <Coins className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
            <button className="mt-4 text-blue-600 font-semibold text-sm flex items-center gap-1">
              Redeem Point <ArrowLeft className="w-3 h-3 rotate-180" />
            </button>
          </Card>
        </div>

        {/* Transaction History */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold">Transaction History</h2>
            <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <DialogTrigger asChild>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                  <Filter className="w-5 h-5 text-foreground" />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Filter</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Date Range */}
                  <div>
                    <p className="text-sm font-medium mb-2">Date Range</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <p className="text-xs text-muted-foreground mb-1">Start Date</p>
                        <Input
                          ref={startDateInputRef}
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          max={endDate}
                          className={`pr-10 [&::-webkit-calendar-picker-indicator]:hidden ${!isStartDateValid ? 'border-red-500' : ''}`}
                        />
                        <Calendar
                          className="w-4 h-4 text-muted-foreground absolute right-3 bottom-3 cursor-pointer"
                          onClick={() => {
                            const el = startDateInputRef.current as any;
                            if (el?.showPicker) el.showPicker(); else startDateInputRef.current?.focus();
                          }}
                        />
                        {!isStartDateValid && (
                          <p className="text-xs text-red-500 mt-1">Start date must be before end date</p>
                        )}
                      </div>
                      <div className="relative">
                        <p className="text-xs text-muted-foreground mb-1">End Date</p>
                        <Input
                          ref={endDateInputRef}
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          min={startDate}
                          max={today.toISOString().split('T')[0]}
                          className={`pr-10 [&::-webkit-calendar-picker-indicator]:hidden ${!isEndDateValid ? 'border-red-500' : ''}`}
                        />
                        <Calendar
                          className="w-4 h-4 text-muted-foreground absolute right-3 bottom-3 cursor-pointer"
                          onClick={() => {
                            const el = endDateInputRef.current as any;
                            if (el?.showPicker) el.showPicker(); else endDateInputRef.current?.focus();
                          }}
                        />
                        {!isEndDateValid && (
                          <p className="text-xs text-red-500 mt-1">End date cannot be in the future</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Type - Multi Select */}
                  <div>
                    <p className="text-sm font-medium mb-2">Action Type</p>
                    <div className="space-y-2">
                      {[
                        { value: "purchase-order", label: "Purchase Order" },
                        { value: "redeem-point", label: "Redeem Point" },
                        { value: "earn-point", label: "Earn Point" },
                        { value: "expire-point", label: "Expire Point" },
                        { value: "other", label: "Other" }
                      ].map((option) => (
                        <div key={option.value} className="flex items-center space-x-2">
                          <Checkbox
                            id={option.value}
                            checked={selectedActionTypes.includes(option.value)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedActionTypes([...selectedActionTypes, option.value]);
                              } else {
                                setSelectedActionTypes(selectedActionTypes.filter(type => type !== option.value));
                              }
                            }}
                          />
                          <Label htmlFor={option.value} className="text-sm">{option.label}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status - Multi Select */}
                  <div>
                    <p className="text-sm font-medium mb-2">Status</p>
                    <div className="space-y-2">
                      {[
                        { value: "Success", label: "Success" },
                        { value: "Failed", label: "Failed" },
                        { value: "Pending", label: "Pending" }
                      ].map((option) => (
                        <div key={option.value} className="flex items-center space-x-2">
                          <Checkbox
                            id={option.value}
                            checked={selectedStatuses.includes(option.value)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedStatuses([...selectedStatuses, option.value]);
                              } else {
                                setSelectedStatuses(selectedStatuses.filter(status => status !== option.value));
                              }
                            }}
                          />
                          <Label htmlFor={option.value} className="text-sm">{option.label}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setStartDate(defaultStartDate);
                        setEndDate(defaultEndDate);
                        setSelectedActionTypes([]);
                        setSelectedStatuses([]);
                      }} 
                      className="rounded-lg h-11 px-6"
                    >
                      Reset
                    </Button>
                    <Button 
                      onClick={() => setIsFilterOpen(false)} 
                      disabled={!isEndDateValid || !isStartDateValid}
                      className="rounded-lg h-11 px-6"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Active Filter Tags */}
          {(startDate !== defaultStartDate || endDate !== defaultEndDate || selectedActionTypes.length > 0 || selectedStatuses.length > 0) && (
            <div className="px-4 py-3 border-b border-border">
              <div className="flex flex-wrap gap-2 items-center">
                {/* Date Range Tags */}
                {startDate !== defaultStartDate && (
                  <Badge className="bg-blue-50 text-blue-600 border-blue-200 flex items-center gap-1">
                    From: {new Date(startDate).toLocaleDateString('en-GB')}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => setStartDate(defaultStartDate)}
                    />
                  </Badge>
                )}
                {endDate !== defaultEndDate && (
                  <Badge className="bg-blue-50 text-blue-600 border-blue-200 flex items-center gap-1">
                    To: {new Date(endDate).toLocaleDateString('en-GB')}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => setEndDate(defaultEndDate)}
                    />
                  </Badge>
                )}
                
                {/* Action Type Tags */}
                {selectedActionTypes.map((actionType) => (
                  <Badge key={actionType} className="bg-blue-50 text-blue-600 border-blue-200 flex items-center gap-1">
                    {actionType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => setSelectedActionTypes(selectedActionTypes.filter(type => type !== actionType))}
                    />
                  </Badge>
                ))}
                
                {/* Status Tags */}
                {selectedStatuses.map((status) => (
                  <Badge key={status} className="bg-blue-50 text-blue-600 border-blue-200 flex items-center gap-1">
                    {status}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => setSelectedStatuses(selectedStatuses.filter(s => s !== status))}
                    />
                  </Badge>
                ))}
                
                {/* Clear All Button */}
                <button 
                  className="text-blue-600 text-sm font-medium hover:underline"
                  onClick={() => {
                    setStartDate(defaultStartDate);
                    setEndDate(defaultEndDate);
                    setSelectedActionTypes([]);
                    setSelectedStatuses([]);
                  }}
                >
                  Clear all
                </button>
              </div>
            </div>
          )}

          <div className="divide-y divide-border">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-start gap-4 p-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    {transaction.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{transaction.type}</p>
                    {transaction.details.order && (
                      <p className="text-xs text-muted-foreground">Order {transaction.details.order}</p>
                    )}
                    {transaction.details.voucher && (
                      <p className="text-xs text-muted-foreground">Voucher {transaction.details.voucher}</p>
                    )}
                    {transaction.details.store && (
                      <p className="text-xs text-muted-foreground">Store: {transaction.details.store}</p>
                    )}
                    <p className="text-xs text-muted-foreground">{transaction.details.date}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`font-semibold text-sm ${transaction.pointColor}`}>{transaction.points}</p>
                    <p className={`text-xs ${transaction.statusColor}`}>{transaction.status}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <p>No transactions found matching your filters.</p>
              </div>
            )}
          </div>
        </Card>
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

export default PointHistory;
