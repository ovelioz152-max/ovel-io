import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  /** Price in cents (bigint) */
  priceCents: bigint;
  currency?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Show "Free" for zero-price products */
  showFree?: boolean;
}

const sizeClasses: Record<string, string> = {
  sm: "text-sm font-semibold",
  md: "text-base font-bold",
  lg: "text-2xl font-bold",
};

export function PriceDisplay({
  priceCents,
  currency = "USD",
  className,
  size = "md",
  showFree = true,
}: PriceDisplayProps) {
  const cents = Number(priceCents);

  if (cents === 0 && showFree) {
    return (
      <span className={cn(sizeClasses[size], "text-accent", className)}>
        Free
      </span>
    );
  }

  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);

  return (
    <span className={cn(sizeClasses[size], "text-foreground", className)}>
      {formatted}
    </span>
  );
}
