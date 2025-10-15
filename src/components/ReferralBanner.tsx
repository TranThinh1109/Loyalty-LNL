import bannerImage from "@/assets/referral-banner.jpg";

const ReferralBanner = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-6 mb-6">
      <div className="relative z-10">
        <h2 className="text-2xl font-bold text-primary mb-3">Mời bạn tham gia</h2>
        <p className="text-foreground/80 leading-relaxed max-w-md">
          Mời bạn bè mua sắm và nhận <span className="font-semibold text-accent">5.000 điểm thưởng</span> cho mỗi đơn hàng đầu tiên thành công của họ.
        </p>
      </div>
      <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
        <img 
          src={bannerImage} 
          alt="Referral program" 
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default ReferralBanner;
