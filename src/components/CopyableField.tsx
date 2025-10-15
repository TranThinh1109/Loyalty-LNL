import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CopyableFieldProps {
  label: string;
  value: string;
  onCopy?: () => void;
}

const CopyableField = ({ label, value, onCopy }: CopyableFieldProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success("Đã sao chép thành công!");
      onCopy?.();
      
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      toast.error("Không thể sao chép");
    }
  };

  return (
    <div className="bg-card rounded-xl p-4 border border-border mb-4 transition-all hover:border-primary/30">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground mb-1">{label}</p>
          <p className="text-base text-foreground/90 font-medium">{value}</p>
        </div>
        <button
          onClick={handleCopy}
          className="ml-4 p-2.5 rounded-lg bg-secondary hover:bg-primary/10 transition-colors"
          aria-label="Copy"
        >
          {copied ? (
            <Check className="w-5 h-5 text-success" />
          ) : (
            <Copy className="w-5 h-5 text-muted-foreground" />
          )}
        </button>
      </div>
    </div>
  );
};

export default CopyableField;
