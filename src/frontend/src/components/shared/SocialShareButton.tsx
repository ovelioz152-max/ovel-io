import { cn } from "@/lib/utils";
import type { SocialPlatform } from "@/types";
import { Check, Copy, Facebook, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";

interface SocialShareButtonProps {
  platform: SocialPlatform;
  url: string;
  title?: string;
  /** Optional: record share to analytics */
  onShare?: (platform: SocialPlatform) => void;
  className?: string;
  /** Show label alongside icon */
  showLabel?: boolean;
}

const PLATFORM_CONFIG: Record<
  SocialPlatform,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    getShareUrl: (url: string, title?: string) => string | null;
  }
> = {
  twitter: {
    label: "Twitter",
    icon: Twitter,
    getShareUrl: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}${title ? `&text=${encodeURIComponent(title)}` : ""}`,
  },
  facebook: {
    label: "Facebook",
    icon: Facebook,
    getShareUrl: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  linkedin: {
    label: "LinkedIn",
    icon: Linkedin,
    getShareUrl: (url, title) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}${title ? `&title=${encodeURIComponent(title)}` : ""}`,
  },
  copy: {
    label: "Copy link",
    icon: Copy,
    getShareUrl: () => null,
  },
};

export function SocialShareButton({
  platform,
  url,
  title,
  onShare,
  className,
  showLabel = true,
}: SocialShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const config = PLATFORM_CONFIG[platform];
  const Icon = copied && platform === "copy" ? Check : config.icon;
  const label = copied && platform === "copy" ? "Copied!" : config.label;

  async function handleClick() {
    if (platform === "copy") {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Fallback for older browsers
        const ta = document.createElement("textarea");
        ta.value = url;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
      onShare?.(platform);
      return;
    }

    // Try native share API first on mobile
    if (
      platform === "twitter" &&
      typeof navigator.share === "function" &&
      /Mobi|Android/i.test(navigator.userAgent)
    ) {
      try {
        await navigator.share({ url, title });
        onShare?.(platform);
        return;
      } catch {
        // Fall through to window.open
      }
    }

    const shareUrl = config.getShareUrl(url, title);
    if (shareUrl) {
      window.open(
        shareUrl,
        "_blank",
        "noopener,noreferrer,width=600,height=400",
      );
    }
    onShare?.(platform);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "social-share-button touch-target",
        copied && platform === "copy" && "text-accent",
        className,
      )}
      aria-label={`Share on ${config.label}`}
      data-ocid={`social-share-${platform}`}
    >
      <Icon className="social-icon shrink-0" />
      {showLabel && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}

interface SocialShareGroupProps {
  url: string;
  title?: string;
  platforms?: SocialPlatform[];
  onShare?: (platform: SocialPlatform) => void;
  className?: string;
  showLabels?: boolean;
}

export function SocialShareGroup({
  url,
  title,
  platforms = ["twitter", "facebook", "linkedin", "copy"],
  onShare,
  className,
  showLabels = true,
}: SocialShareGroupProps) {
  return (
    <div
      className={cn("flex flex-wrap gap-2", className)}
      data-ocid="social-share-group"
    >
      {platforms.map((platform) => (
        <SocialShareButton
          key={platform}
          platform={platform}
          url={url}
          title={title}
          onShare={onShare}
          showLabel={showLabels}
        />
      ))}
    </div>
  );
}
