import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductType } from "@/types";
import { BookOpen, Calendar, Download, RefreshCw } from "lucide-react";

interface ProductTypeBadgeProps {
  productType: ProductType;
  className?: string;
}

const typeConfig: Record<
  string,
  { label: string; icon: React.ElementType; className: string }
> = {
  DigitalDownload: {
    label: "Digital Download",
    icon: Download,
    className: "bg-primary/10 text-primary border-primary/20",
  },
  Course: {
    label: "Course",
    icon: BookOpen,
    className: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  },
  Booking: {
    label: "Booking",
    icon: Calendar,
    className: "bg-accent/15 text-accent-foreground border-accent/25",
  },
  Subscription: {
    label: "Subscription",
    icon: RefreshCw,
    className: "bg-muted text-muted-foreground border-border",
  },
};

export function ProductTypeBadge({
  productType,
  className,
}: ProductTypeBadgeProps) {
  const config = typeConfig[productType.kind] ?? {
    label: productType.kind,
    icon: Download,
    className: "bg-muted text-muted-foreground",
  };
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 border",
        config.className,
        className,
      )}
    >
      <Icon className="w-3 h-3" />
      {config.label}
    </Badge>
  );
}
