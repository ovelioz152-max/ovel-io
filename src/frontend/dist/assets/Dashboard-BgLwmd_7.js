import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, B as Button, S as Skeleton, L as Link } from "./index-Du2f8b4d.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-BdobGQx4.js";
import { C as Card, a as CardContent } from "./card-wP5lm3BF.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as LoaderCircle, T as Textarea } from "./textarea-DGqIg_3C.js";
import { I as Input } from "./input-BydkMZnb.js";
import { P as Plus, L as Label, u as ue } from "./index-C4LGUQvf.js";
import { i as useCreatorProfile, j as useProducts, k as useOrders, l as useAnalytics, m as useUpdateCreatorProfile, n as useReferralStats, o as useGenerateReferralLink } from "./use-backend-BQCpm5y3.js";
import { u as useFileUpload, U as Upload } from "./use-file-upload-DXCqOTeH.js";
import { D as DashboardLayout } from "./DashboardLayout-otVUfjXd.js";
import { m as motion } from "./proxy-BZDn5fWX.js";
import { S as ShoppingBag } from "./index-BNk4Kqm9.js";
import { A as ArrowRight } from "./arrow-right-DoGthsjW.js";
import { D as DollarSign, T as TrendingUp } from "./trending-up-DzwAst2o.js";
import { E as Eye } from "./eye-KyaLhh9d.js";
import { E as ExternalLink } from "./external-link-B2z3Ai24.js";
import { L as Link2 } from "./link-2-BuRvgs7n.js";
import { C as Check } from "./check-BdzNNUiT.js";
import { C as Copy } from "./copy-BthtvoYK.js";
import { Z as Zap } from "./zap-BApYfnKg.js";
import "./folder-open-BFL--xvq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function ProfileEditModal({
  open,
  onClose,
  existing
}) {
  var _a, _b, _c, _d, _e;
  const { mutate: updateProfile, isPending } = useUpdateCreatorProfile();
  const { uploadFile, state: uploadState } = useFileUpload();
  const fileRef = reactExports.useRef(null);
  const [form, setForm] = reactExports.useState({
    displayName: (existing == null ? void 0 : existing.displayName) ?? "",
    bio: (existing == null ? void 0 : existing.bio) ?? "",
    avatarUrl: (existing == null ? void 0 : existing.avatarUrl) ?? "/assets/logo.jpg",
    logoUrl: (existing == null ? void 0 : existing.logoUrl) ?? "",
    slug: (existing == null ? void 0 : existing.slug) ?? "",
    primaryColor: (existing == null ? void 0 : existing.primaryColor) ?? "#f59e0b",
    accentColor: (existing == null ? void 0 : existing.accentColor) ?? "#10b981",
    fontPairing: (existing == null ? void 0 : existing.fontPairing) ?? "modern",
    twitter: ((_a = existing == null ? void 0 : existing.socialLinks) == null ? void 0 : _a.twitter) ?? "",
    instagram: ((_b = existing == null ? void 0 : existing.socialLinks) == null ? void 0 : _b.instagram) ?? "",
    youtube: ((_c = existing == null ? void 0 : existing.socialLinks) == null ? void 0 : _c.youtube) ?? "",
    tiktok: ((_d = existing == null ? void 0 : existing.socialLinks) == null ? void 0 : _d.tiktok) ?? "",
    website: ((_e = existing == null ? void 0 : existing.socialLinks) == null ? void 0 : _e.website) ?? ""
  });
  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));
  const handleAvatarUpload = async (e) => {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    const blob = await uploadFile(file);
    if (blob) {
      const url = blob.getDirectURL();
      setForm((prev) => ({ ...prev, avatarUrl: url }));
    }
  };
  const handleSave = () => {
    if (!form.displayName.trim()) {
      ue.error("Display name is required");
      return;
    }
    if (!form.slug.trim()) {
      ue.error("Store URL slug is required");
      return;
    }
    updateProfile(
      {
        displayName: form.displayName,
        bio: form.bio,
        avatarUrl: form.avatarUrl,
        logoUrl: form.logoUrl || void 0,
        slug: form.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        primaryColor: form.primaryColor,
        accentColor: form.accentColor,
        fontPairing: form.fontPairing,
        socialLinks: {
          twitter: form.twitter || void 0,
          instagram: form.instagram || void 0,
          youtube: form.youtube || void 0,
          tiktok: form.tiktok || void 0,
          website: form.website || void 0
        }
      },
      {
        onSuccess: () => {
          ue.success("Profile saved!");
          onClose();
        },
        onError: () => ue.error("Failed to save profile")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg", children: existing ? "Edit profile" : "Set up your store" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Avatar,
          {
            className: "w-16 h-16 cursor-pointer",
            onClick: () => {
              var _a2;
              return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: form.avatarUrl }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-bold text-lg", children: form.displayName ? form.displayName[0].toUpperCase() : /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-6 h-6" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              accept: "image/*",
              className: "hidden",
              onChange: handleAvatarUpload
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => {
                var _a2;
                return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
              },
              disabled: uploadState.isUploading,
              children: [
                uploadState.isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                uploadState.isUploading ? `${uploadState.progress}%` : "Upload photo"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "JPG, PNG, WebP up to 5MB" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "logoUrl", children: "Brand logo URL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "logoUrl",
            type: "url",
            value: form.logoUrl,
            onChange: set("logoUrl"),
            placeholder: "https://… or /assets/logo-brand.jpg",
            "data-ocid": "profile-logo-url"
          }
        ),
        form.logoUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2 p-3 bg-muted/40 rounded-lg border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: form.logoUrl,
              alt: "Logo preview",
              className: "max-h-[48px] max-w-[140px] w-auto h-auto object-contain",
              onError: (e) => {
                e.currentTarget.style.display = "none";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Logo preview" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Displayed above your avatar on your public storefront." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "displayName", children: "Display name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "displayName",
              value: form.displayName,
              onChange: set("displayName"),
              placeholder: "Jane Doe"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bio", children: "Bio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "bio",
              value: form.bio,
              onChange: set("bio"),
              placeholder: "Tell your audience who you are...",
              rows: 3
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "slug", children: "Store URL slug *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-input rounded-lg overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-2 bg-muted text-muted-foreground text-sm border-r border-input whitespace-nowrap", children: "ovel.io/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "slug",
                value: form.slug,
                onChange: set("slug"),
                placeholder: "your-name",
                className: "border-0 rounded-none focus-visible:ring-0"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "primaryColor", children: "Primary color" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border border-input rounded-lg p-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "primaryColor",
                type: "color",
                value: form.primaryColor,
                onChange: set("primaryColor"),
                className: "w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-mono", children: form.primaryColor })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "accentColor", children: "Accent color" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border border-input rounded-lg p-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "accentColor",
                type: "color",
                value: form.accentColor,
                onChange: set("accentColor"),
                className: "w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-mono", children: form.accentColor })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-2.5", children: "Social links" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
          {
            key: "twitter",
            label: "Twitter / X",
            placeholder: "@handle"
          },
          {
            key: "instagram",
            label: "Instagram",
            placeholder: "@handle"
          },
          {
            key: "youtube",
            label: "YouTube",
            placeholder: "Channel URL"
          },
          {
            key: "tiktok",
            label: "TikTok",
            placeholder: "@handle"
          },
          {
            key: "website",
            label: "Website",
            placeholder: "https://yoursite.com"
          }
        ].map(({ key, label, placeholder }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-20 flex-shrink-0", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form[key],
              onChange: set(key),
              placeholder,
              className: "h-8 text-sm"
            }
          )
        ] }, key)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            onClick: handleSave,
            disabled: isPending,
            "data-ocid": "profile-save",
            children: [
              isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }) : null,
              existing ? "Save changes" : "Create store"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function ReferralLinksCard() {
  var _a;
  const { data: referralStats, isLoading: statsLoading } = useReferralStats();
  const { mutate: generateLink, isPending: isGenerating } = useGenerateReferralLink();
  const [copied, setCopied] = reactExports.useState(false);
  const referralUrl = ((_a = referralStats == null ? void 0 : referralStats.byLink) == null ? void 0 : _a[0]) ? `${window.location.origin}/r/${referralStats.byLink[0].code}` : null;
  const handleCopy = () => {
    if (!referralUrl) return;
    navigator.clipboard.writeText(referralUrl).then(() => {
      setCopied(true);
      ue.success("Referral link copied!");
      setTimeout(() => setCopied(false), 2e3);
    });
  };
  const handleGenerate = () => {
    generateLink(void 0, {
      onSuccess: () => ue.success("Referral link generated!"),
      onError: () => ue.error("Failed to generate referral link")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.35, duration: 0.35 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Referral Links" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Share your link and earn on every referral" })
          ] })
        ] }),
        statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 flex-1 rounded-lg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 flex-1 rounded-lg" })
          ] })
        ] }) : referralUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 mb-4",
              "data-ocid": "referral-link-display",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex items-center bg-muted/40 border border-border rounded-lg px-3 py-2 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-3.5 h-3.5 text-muted-foreground flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-mono truncate", children: referralUrl })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "gap-1.5 flex-shrink-0 min-h-[44px] px-3",
                    onClick: handleCopy,
                    "aria-label": "Copy referral link",
                    "data-ocid": "referral-copy-btn",
                    children: [
                      copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: copied ? "Copied!" : "Copy" })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-2 gap-3",
              "data-ocid": "referral-stats",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-3 text-center border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: Number((referralStats == null ? void 0 : referralStats.totalClicks) ?? 0).toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Total Clicks" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-3 text-center border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: Number(
                    (referralStats == null ? void 0 : referralStats.totalConversions) ?? 0
                  ).toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Conversions" })
                ] })
              ]
            }
          )
        ] }) : (
          /* Empty state — no link yet */
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Generate a unique referral link to share with your audience." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "gap-1.5 min-h-[44px]",
                onClick: handleGenerate,
                disabled: isGenerating,
                "data-ocid": "referral-generate-btn",
                children: [
                  isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-4 h-4" }),
                  isGenerating ? "Generating…" : "Generate Referral Link"
                ]
              }
            )
          ] })
        )
      ] }) })
    }
  );
}
function Dashboard() {
  var _a;
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const { data: profile, isLoading: profileLoading } = useCreatorProfile();
  const { data: products = [] } = useProducts();
  const { data: orders = [] } = useOrders();
  const { data: analytics } = useAnalytics("days30");
  const [profileModalOpen, setProfileModalOpen] = reactExports.useState(false);
  if (!isAuthenticated && !authLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex flex-col items-center justify-center text-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-10 h-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground mb-3", children: "Your creator store awaits" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-sm text-base leading-relaxed", children: "Sell digital products, courses, and bookings. Sign in to manage your store." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              size: "lg",
              className: "gap-2 font-semibold px-8 h-12 text-base",
              "data-ocid": "dashboard-login",
              children: [
                "Sign in with Internet Identity",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-5 h-5" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Secure, passwordless login on the Internet Computer" })
        ]
      }
    ) });
  }
  if (authLoading || profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-48 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) })
    ] }) });
  }
  if (!profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardLayout, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileEditModal, { open: true, onClose: () => {
      }, existing: null }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-8 h-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Welcome! Let's set up your store" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xs", children: "Fill in your details to get your storefront live in seconds." })
      ] })
    ] });
  }
  const stats = [
    {
      label: "Total Revenue",
      value: analytics ? `$${(Number(analytics.totalRevenue) / 100).toFixed(2)}` : "$0.00",
      icon: DollarSign,
      sub: "Last 30 days"
    },
    {
      label: "Products",
      value: products.length.toString(),
      icon: ShoppingBag,
      sub: `${products.filter((p) => p.published).length} published`
    },
    {
      label: "Orders",
      value: orders.length.toString(),
      icon: TrendingUp,
      sub: "All time"
    },
    {
      label: "Total Views",
      value: analytics ? Number(analytics.totalViews).toLocaleString() : "0",
      icon: Eye,
      sub: "Last 30 days"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl text-foreground", children: [
          "Welcome back, ",
          profile.displayName,
          "! 👋"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Here's an overview of your store performance." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "gap-1.5 text-xs flex-shrink-0 hidden md:flex",
          onClick: () => setProfileModalOpen(true),
          "data-ocid": "dashboard-edit-profile",
          children: "Edit profile"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8", children: stats.map((stat, i) => {
      const Icon = stat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.07, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: stat.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: stat.sub })
          ] }) })
        },
        stat.label
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Recent products" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", className: "gap-1 text-xs", children: [
            "View all ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
          ] }) })
        ] }),
        products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3", children: "No products yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5",
              "data-ocid": "dashboard-add-product",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add product"
              ]
            }
          ) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: products.slice(0, 4).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between py-2 border-b border-border last:border-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium truncate flex-1 min-w-0", children: p.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-3 flex-shrink-0", children: [
                !p.published && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Draft" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
                  "$",
                  (Number(p.price) / 100).toFixed(0)
                ] })
              ] })
            ]
          },
          p.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Your storefront" }),
          profile.slug && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/creator/$slug", params: { slug: profile.slug }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", className: "gap-1 text-xs", children: [
            "Preview ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 text-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-12 h-12 mx-auto mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AvatarImage,
              {
                src: profile.avatarUrl,
                alt: profile.displayName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-bold", children: (_a = profile.displayName[0]) == null ? void 0 : _a.toUpperCase() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: profile.displayName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            "ovel.io/",
            profile.slug
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "w-full gap-1.5 text-xs",
            onClick: () => setProfileModalOpen(true),
            "data-ocid": "dashboard-profile-edit-card",
            children: "Edit profile"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferralLinksCard, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
      {
        label: "Manage Products",
        href: "/dashboard/products",
        icon: ShoppingBag
      },
      { label: "View Analytics", href: "/dashboard/analytics", icon: Eye },
      { label: "See Orders", href: "/dashboard/orders", icon: TrendingUp }
    ].map((item, i) => {
      const Icon = item.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.3 + i * 0.07 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: item.href, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border hover:border-primary/40 hover:bg-muted/30 transition-smooth cursor-pointer group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex flex-col items-center text-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: item.label })
          ] }) }) })
        },
        item.label
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProfileEditModal,
      {
        open: profileModalOpen,
        onClose: () => setProfileModalOpen(false),
        existing: profile
      }
    )
  ] });
}
export {
  Dashboard as default
};
