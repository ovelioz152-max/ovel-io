import {
  AvatarFallback,
  AvatarImage,
  Avatar as ShadAvatar,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  name?: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses: Record<string, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
  xl: "w-20 h-20 text-xl",
};

function getInitials(name?: string): string {
  if (!name) return "?";
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function CreatorAvatar({
  src,
  name,
  className,
  size = "md",
}: AvatarProps) {
  const initials = getInitials(name);

  return (
    <ShadAvatar className={cn(sizeClasses[size], className)}>
      {src && <AvatarImage src={src} alt={name ?? "Creator avatar"} />}
      <AvatarFallback className="bg-primary/10 text-primary font-semibold font-display">
        {initials}
      </AvatarFallback>
    </ShadAvatar>
  );
}
