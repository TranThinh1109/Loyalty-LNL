interface ReferralProgressProps {
  totalInvited: number;
  successfulPurchases: number;
  maxReferrals?: number;
}

const ReferralProgress = ({ 
  totalInvited, 
  successfulPurchases,
  maxReferrals = 5 
}: ReferralProgressProps) => {
  const pointsPerReferral = 5000;
  const maxPoints = maxReferrals * pointsPerReferral;
  const earnedPoints = successfulPurchases * pointsPerReferral;
  const progressPercentage = (successfulPurchases / maxReferrals) * 100;

  return (
    <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl p-5 mb-6 border border-accent/20">
      <p className="text-sm text-foreground/70 mb-3">
        Đã có <span className="font-bold text-primary">{totalInvited} người bạn</span> tham gia LocknLock từ lời mời của bạn
      </p>
      
      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-medium text-foreground/60">
            {successfulPurchases}/{maxReferrals} lời mời
          </span>
          <span className="text-xs font-bold text-accent">
            {earnedPoints.toLocaleString()}đ
          </span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-foreground/80 leading-relaxed">
        Bạn đã mời <span className="font-semibold text-primary">{successfulPurchases}/{maxReferrals}</span> người bạn mới mua hàng trong tháng này.
        <br />
        Nhận <span className="font-semibold text-accent">{pointsPerReferral.toLocaleString()} điểm thưởng</span> cho mỗi người — tối đa <span className="font-semibold text-accent">{maxPoints.toLocaleString()} điểm/tháng</span>!
      </p>
    </div>
  );
};

export default ReferralProgress;
