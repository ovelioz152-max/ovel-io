import { j as jsxRuntimeExports, S as Skeleton, a as cn } from "./index-Du2f8b4d.js";
import { B as Badge } from "./badge-Dm039Ais.js";
import { C as Card, a as CardContent } from "./card-wP5lm3BF.js";
import { k as useOrders } from "./use-backend-BQCpm5y3.js";
import { D as DashboardLayout, r as ClipboardList } from "./DashboardLayout-otVUfjXd.js";
import "./avatar-BdobGQx4.js";
import "./index-BNk4Kqm9.js";
import "./external-link-B2z3Ai24.js";
import "./folder-open-BFL--xvq.js";
const statusConfig = {
  pending: {
    label: "Pending",
    className: "bg-primary/10 text-primary border-primary/20"
  },
  completed: {
    label: "Completed",
    className: "bg-accent/10 text-accent border-accent/20"
  },
  failed: {
    label: "Failed",
    className: "bg-destructive/10 text-destructive border-destructive/20"
  },
  refunded: {
    label: "Refunded",
    className: "bg-muted text-muted-foreground border-border"
  }
};
function formatDate(ts) {
  const date = new Date(Number(ts) / 1e6);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function shortId(id) {
  return `#${id.slice(0, 8).toUpperCase()}`;
}
function DashboardOrders() {
  const { data: orders = [], isLoading } = useOrders();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Orders" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
        orders.length,
        " total order",
        orders.length !== 1 ? "s" : ""
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, i)) }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-dashed border-border rounded-xl p-16 text-center",
        "data-ocid": "orders-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-6 h-6 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "No orders yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "When someone buys your product, it'll show up here." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block bg-card rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_2fr_2fr_1fr_auto_auto] gap-4 px-4 py-2.5 border-b border-border bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Buyer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: "Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Date" })
        ] }),
        orders.map((order) => {
          const status = statusConfig[order.status] ?? statusConfig.pending;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[auto_2fr_2fr_1fr_auto_auto] gap-4 px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/20 transition-smooth items-center",
              "data-ocid": "order-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: shortId(order.id) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate min-w-0", children: order.buyerEmail }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground truncate min-w-0", children: [
                  order.productId.slice(0, 16),
                  "…"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground text-right", children: [
                  "$",
                  (Number(order.amount) / 100).toFixed(2)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "text-xs border whitespace-nowrap",
                      status.className
                    ),
                    children: status.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground whitespace-nowrap", children: formatDate(order.createdAt) })
              ]
            },
            order.id
          );
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden space-y-3", children: orders.map((order) => {
        const status = statusConfig[order.status] ?? statusConfig.pending;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "border-border",
            "data-ocid": "order-card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground", children: shortId(order.id) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-0.5 truncate max-w-[180px]", children: order.buyerEmail })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-base", children: [
                    "$",
                    (Number(order.amount) / 100).toFixed(2)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(order.createdAt) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground truncate max-w-[140px]", children: [
                  "Product: ",
                  order.productId.slice(0, 12),
                  "…"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn("text-xs border", status.className),
                    children: status.label
                  }
                )
              ] })
            ] })
          },
          order.id
        );
      }) })
    ] })
  ] });
}
export {
  DashboardOrders as default
};
