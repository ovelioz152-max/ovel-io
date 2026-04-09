import { c as createLucideIcon, j as jsxRuntimeExports, a as cn } from "./index-Du2f8b4d.js";
import { B as Badge } from "./badge-Dm039Ais.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const sizeClasses = {
  sm: "text-sm font-semibold",
  md: "text-base font-bold",
  lg: "text-2xl font-bold"
};
function PriceDisplay({
  priceCents,
  currency = "USD",
  className,
  size = "md",
  showFree = true
}) {
  const cents = Number(priceCents);
  if (cents === 0 && showFree) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn(sizeClasses[size], "text-accent", className), children: "Free" });
  }
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2
  }).format(cents / 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn(sizeClasses[size], "text-foreground", className), children: formatted });
}
const typeConfig = {
  DigitalDownload: {
    label: "Digital Download",
    icon: Download,
    className: "bg-primary/10 text-primary border-primary/20"
  },
  Course: {
    label: "Course",
    icon: BookOpen,
    className: "bg-secondary/20 text-secondary-foreground border-secondary/30"
  },
  Booking: {
    label: "Booking",
    icon: Calendar,
    className: "bg-accent/15 text-accent-foreground border-accent/25"
  },
  Subscription: {
    label: "Subscription",
    icon: RefreshCw,
    className: "bg-muted text-muted-foreground border-border"
  }
};
function ProductTypeBadge({
  productType,
  className
}) {
  const config = typeConfig[productType.kind] ?? {
    label: productType.kind,
    icon: Download,
    className: "bg-muted text-muted-foreground"
  };
  const Icon = config.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: cn(
        "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 border",
        config.className,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }),
        config.label
      ]
    }
  );
}
export {
  BookOpen as B,
  Calendar as C,
  Download as D,
  ProductTypeBadge as P,
  RefreshCw as R,
  PriceDisplay as a
};
