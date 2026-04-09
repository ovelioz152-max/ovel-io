import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, S as Skeleton } from "./index-Du2f8b4d.js";
import { C as Card, a as CardContent } from "./card-wP5lm3BF.js";
import { l as useAnalytics, j as useProducts, y as useExtendedAnalyticsSummary, n as useReferralStats } from "./use-backend-BQCpm5y3.js";
import { D as DashboardLayout, s as ChartNoAxesColumn } from "./DashboardLayout-otVUfjXd.js";
import { D as DollarSign, T as TrendingUp } from "./trending-up-DzwAst2o.js";
import { E as Eye } from "./eye-KyaLhh9d.js";
import { L as Link2 } from "./link-2-BuRvgs7n.js";
import { S as Share2, L as Linkedin, F as Facebook, T as Twitter } from "./twitter-Krmm3oov.js";
import "./avatar-BdobGQx4.js";
import "./index-BNk4Kqm9.js";
import "./external-link-B2z3Ai24.js";
import "./folder-open-BFL--xvq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
  ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
  ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
  ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
  [
    "path",
    {
      d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
      key: "s0h3yz"
    }
  ]
];
const MousePointerClick = createLucideIcon("mouse-pointer-click", __iconNode);
const ranges = [
  { label: "7 days", value: "days7" },
  { label: "30 days", value: "days30" },
  { label: "All time", value: "all" }
];
function HorizontalBar({
  label,
  value,
  max,
  formattedValue,
  delay
}) {
  const pct = max > 0 ? Math.max(3, value / max * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", style: { animationDelay: `${delay}ms` }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[60%]", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground ml-2 flex-shrink-0", children: formattedValue })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full bg-primary rounded-full transition-all duration-700 ease-out",
        style: { width: `${pct}%` }
      }
    ) })
  ] });
}
const PLATFORM_ICONS = {
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
  copy: Link2
};
const PLATFORM_COLORS = {
  twitter: "bg-primary/8 text-primary border-primary/20",
  facebook: "bg-accent/10 text-accent-foreground border-accent/20",
  linkedin: "bg-secondary text-secondary-foreground border-border",
  copy: "bg-muted text-muted-foreground border-border"
};
const PLATFORM_LABELS = {
  twitter: "Twitter / X",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  copy: "Copy Link"
};
function DashboardAnalytics() {
  const [range, setRange] = reactExports.useState("days30");
  const { data: analytics, isLoading } = useAnalytics(range);
  const { data: products = [] } = useProducts();
  const { data: extended, isLoading: extLoading } = useExtendedAnalyticsSummary();
  const { data: referralStats, isLoading: referralLoading } = useReferralStats();
  const productNameMap = {};
  for (const p of products) {
    productNameMap[p.id] = p.title;
  }
  const stats = [
    {
      label: "Total Revenue",
      value: analytics ? `$${(Number(analytics.totalRevenue) / 100).toFixed(2)}` : "$0.00",
      icon: DollarSign
    },
    {
      label: "Total Views",
      value: analytics ? Number(analytics.totalViews).toLocaleString() : "0",
      icon: Eye
    },
    {
      label: "Total Clicks",
      value: analytics ? Number(analytics.totalClicks).toLocaleString() : "0",
      icon: MousePointerClick
    },
    {
      label: "Conversion Rate",
      value: analytics && Number(analytics.totalViews) > 0 ? `${(Number(analytics.totalClicks) / Number(analytics.totalViews) * 100).toFixed(1)}%` : "0%",
      icon: TrendingUp
    }
  ];
  const sortedByRevenue = analytics ? [...analytics.byProduct].sort(
    (a, b) => Number(b.revenue) - Number(a.revenue)
  ) : [];
  const top5ByViews = analytics ? [...analytics.byProduct].sort((a, b) => Number(b.views) - Number(a.views)).slice(0, 5) : [];
  const maxViews = top5ByViews.length > 0 ? Number(top5ByViews[0].views) : 1;
  const socialShareMap = {};
  for (const share of (extended == null ? void 0 : extended.sharesByPlatform) ?? []) {
    const key = share.platform.toLowerCase();
    socialShareMap[key] = (socialShareMap[key] ?? 0) + Number(share.count);
  }
  const socialShareEntries = Object.entries(socialShareMap).sort(
    ([, a], [, b]) => b - a
  );
  const maxShares = socialShareEntries.length > 0 ? socialShareEntries[0][1] : 1;
  const totalShares = socialShareEntries.reduce(
    (sum, [, count]) => sum + count,
    0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Analytics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Track your store performance" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center bg-card border border-border rounded-lg p-1 gap-0.5 self-start sm:self-auto",
          "data-ocid": "analytics-range",
          children: ranges.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setRange(r.value),
              className: cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-smooth",
                range === r.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              ),
              "data-ocid": `analytics-range-${r.value}`,
              children: r.label
            },
            r.value
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8", children: stats.map((stat) => {
      const Icon = stat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: stat.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-20 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: stat.value })
      ] }) }, stat.label);
    }) }),
    !isLoading && (!analytics || analytics.byProduct.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-12 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-6 h-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "No data yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Analytics will appear once your products get views and sales." })
    ] }) }),
    analytics && analytics.byProduct.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Top products by views" })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full rounded" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: top5ByViews.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          HorizontalBar,
          {
            label: productNameMap[item.productId] ?? item.productId.slice(0, 16),
            value: Number(item.views),
            max: maxViews,
            formattedValue: Number(item.views).toLocaleString(),
            delay: idx * 80
          },
          item.productId
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Revenue by product" })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[2fr_1fr_1fr_1fr] gap-2 pb-2 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Product" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: "Views" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: "Clicks" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: "Revenue" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: sortedByRevenue.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[2fr_1fr_1fr_1fr] gap-2 py-2.5 border-b border-border last:border-0 items-center",
              "data-ocid": "analytics-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium truncate min-w-0", children: productNameMap[item.productId] ?? item.productId.slice(0, 12) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground text-right", children: Number(item.views).toLocaleString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground text-right", children: Number(item.clicks).toLocaleString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground text-right", children: [
                  "$",
                  (Number(item.revenue) / 100).toFixed(2)
                ] })
              ]
            },
            item.productId
          )) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", "data-ocid": "analytics-referrals", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Referral Performance" })
        ] }),
        referralLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" })
        ] }) : referralStats ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-3 text-center border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: Number(referralStats.totalClicks ?? 0).toLocaleString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Clicks" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-3 text-center border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: Number(
                referralStats.totalConversions ?? 0
              ).toLocaleString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Conversions" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-3 text-center border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: Number(referralStats.totalClicks ?? 0) > 0 ? `${(Number(referralStats.totalConversions ?? 0) / Number(referralStats.totalClicks) * 100).toFixed(1)}%` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Conv. Rate" })
            ] })
          ] }),
          referralStats.byLink.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "By Link" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: referralStats.byLink.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between py-2 border-b border-border last:border-0",
                "data-ocid": "referral-link-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-foreground truncate max-w-[40%]", children: [
                    "/r/",
                    link.code
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      Number(link.clicks).toLocaleString(),
                      " clicks"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      Number(link.conversions).toLocaleString(),
                      " conv."
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      "$",
                      (Number(link.revenue) / 100).toFixed(2)
                    ] })
                  ] })
                ]
              },
              link.linkId
            )) })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No referral data yet. Generate a referral link from your dashboard to start tracking." })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", "data-ocid": "analytics-social-shares", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Social Shares" })
          ] }),
          totalShares > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground bg-muted/60 rounded-full px-2.5 py-1", children: [
            totalShares.toLocaleString(),
            " total"
          ] })
        ] }),
        extLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded" }, i)) }) : socialShareEntries.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: socialShareEntries.map(([platform, count]) => {
          const IconComp = PLATFORM_ICONS[platform] ?? Share2;
          const colorClass = PLATFORM_COLORS[platform] ?? PLATFORM_COLORS.copy;
          const label = PLATFORM_LABELS[platform] ?? platform.charAt(0).toUpperCase() + platform.slice(1);
          const pct = maxShares > 0 ? Math.max(3, count / maxShares * 100) : 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "w-6 h-6 rounded-md flex items-center justify-center border",
                      colorClass
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconComp, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium", children: label })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-medium", children: count.toLocaleString() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full bg-primary rounded-full transition-all duration-700 ease-out",
                style: { width: `${pct}%` }
              }
            ) })
          ] }, platform);
        }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No shares tracked yet. Social share data will appear once visitors share your products." })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  DashboardAnalytics as default
};
