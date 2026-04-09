import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, S as Skeleton } from "./index-CtB9dOtW.js";
import { C as Card, a as CardContent } from "./card-DUa7Ol4M.js";
import { i as useAnalytics, g as useProducts } from "./use-backend-DgfuZcky.js";
import { D as DashboardLayout, r as ChartNoAxesColumn } from "./DashboardLayout-CmaPnXDA.js";
import { D as DollarSign, T as TrendingUp } from "./trending-up-SudcvfJW.js";
import { E as Eye } from "./eye-BYgaYrRG.js";
import "./avatar-Bx-B0yQD.js";
import "./index-BpLfpZil.js";
import "./external-link-CbS_EBBK.js";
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
function DashboardAnalytics() {
  const [range, setRange] = reactExports.useState("days30");
  const { data: analytics, isLoading } = useAnalytics(range);
  const { data: products = [] } = useProducts();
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
    !isLoading && (!analytics || analytics.byProduct.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-12 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-6 h-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "No data yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Analytics will appear once your products get views and sales." })
    ] }) }),
    analytics && analytics.byProduct.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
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
    ] })
  ] });
}
export {
  DashboardAnalytics as default
};
