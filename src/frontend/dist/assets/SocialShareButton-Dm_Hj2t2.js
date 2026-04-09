import { j as jsxRuntimeExports, a as cn, r as reactExports } from "./index-Du2f8b4d.js";
import { C as Check } from "./check-BdzNNUiT.js";
import { C as Copy } from "./copy-BthtvoYK.js";
import { L as Linkedin, F as Facebook, T as Twitter } from "./twitter-Krmm3oov.js";
const PLATFORM_CONFIG = {
  twitter: {
    label: "Twitter",
    icon: Twitter,
    getShareUrl: (url, title) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}${title ? `&text=${encodeURIComponent(title)}` : ""}`
  },
  facebook: {
    label: "Facebook",
    icon: Facebook,
    getShareUrl: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
  },
  linkedin: {
    label: "LinkedIn",
    icon: Linkedin,
    getShareUrl: (url, title) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}${title ? `&title=${encodeURIComponent(title)}` : ""}`
  },
  copy: {
    label: "Copy link",
    icon: Copy,
    getShareUrl: () => null
  }
};
function SocialShareButton({
  platform,
  url,
  title,
  onShare,
  className,
  showLabel = true
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const config = PLATFORM_CONFIG[platform];
  const Icon = copied && platform === "copy" ? Check : config.icon;
  const label = copied && platform === "copy" ? "Copied!" : config.label;
  async function handleClick() {
    if (platform === "copy") {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2e3);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = url;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopied(true);
        setTimeout(() => setCopied(false), 2e3);
      }
      onShare == null ? void 0 : onShare(platform);
      return;
    }
    if (platform === "twitter" && typeof navigator.share === "function" && /Mobi|Android/i.test(navigator.userAgent)) {
      try {
        await navigator.share({ url, title });
        onShare == null ? void 0 : onShare(platform);
        return;
      } catch {
      }
    }
    const shareUrl = config.getShareUrl(url, title);
    if (shareUrl) {
      window.open(
        shareUrl,
        "_blank",
        "noopener,noreferrer,width=600,height=400"
      );
    }
    onShare == null ? void 0 : onShare(platform);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: handleClick,
      className: cn(
        "social-share-button touch-target",
        copied && platform === "copy" && "text-accent",
        className
      ),
      "aria-label": `Share on ${config.label}`,
      "data-ocid": `social-share-${platform}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "social-icon shrink-0" }),
        showLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: label })
      ]
    }
  );
}
function SocialShareGroup({
  url,
  title,
  platforms = ["twitter", "facebook", "linkedin", "copy"],
  onShare,
  className,
  showLabels = true
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn("flex flex-wrap gap-2", className),
      "data-ocid": "social-share-group",
      children: platforms.map((platform) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        SocialShareButton,
        {
          platform,
          url,
          title,
          onShare,
          showLabel: showLabels
        },
        platform
      ))
    }
  );
}
export {
  SocialShareGroup as S
};
