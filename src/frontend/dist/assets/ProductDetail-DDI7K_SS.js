import { c as createLucideIcon, b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, S as Skeleton } from "./index-Du2f8b4d.js";
import { P as ProductTypeBadge, a as PriceDisplay, D as Download, C as Calendar, B as BookOpen } from "./ProductTypeBadge-x1xJ7yW8.js";
import { S as SocialShareGroup } from "./SocialShareButton-Dm_Hj2t2.js";
import { B as Badge } from "./badge-Dm039Ais.js";
import { S as Separator, R as RefreshCcw } from "./separator-ENm29ETb.js";
import { d as useProduct, e as useRecordProductClick, f as useRecordSocialShare } from "./use-backend-BQCpm5y3.js";
import { S as ShoppingBag } from "./index-BNk4Kqm9.js";
import { A as ArrowLeft } from "./arrow-left-DHlZMCFj.js";
import { m as motion } from "./proxy-BZDn5fWX.js";
import { E as Eye } from "./eye-KyaLhh9d.js";
import { Z as Zap } from "./zap-BApYfnKg.js";
import { S as Share2 } from "./twitter-Krmm3oov.js";
import "./check-BdzNNUiT.js";
import "./copy-BthtvoYK.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
const sampleProduct = {
  id: "1",
  productType: {
    kind: "Course",
    duration: "6 hours",
    moduleCount: 12
  },
  title: "Complete Brand Identity Kit for Creators",
  description: "Everything you need to launch a professional brand — logo templates, color palettes, social media kits, and detailed usage guidelines.\n\nIncludes:\n• 40+ Canva templates\n• Brand strategy workbook (28 pages)\n• Color palette generator\n• Font pairing guide\n• Social media size cheatsheet\n• Commercial license",
  price: BigInt(2900),
  imageUrl: "/assets/generated/product-brand-kit.dim_800x450.jpg",
  viewCount: BigInt(1204),
  clickCount: BigInt(312),
  createdAt: BigInt(Date.now()),
  updatedAt: BigInt(Date.now())
};
function getCtaLabel(productType) {
  switch (productType.kind) {
    case "Course":
      return "View Course";
    case "Booking":
      return "Book Now";
    case "Subscription":
      return "Subscribe";
    default:
      return "Buy Now";
  }
}
function getCtaIcon(productType) {
  switch (productType.kind) {
    case "Course":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" });
    case "Booking":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5" });
    case "Subscription":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "w-5 h-5" });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-5 h-5" });
  }
}
function ProductTypeDetails({ productType }) {
  switch (productType.kind) {
    case "Course":
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 bg-muted/50 rounded-xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total duration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: productType.duration })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 bg-muted/50 rounded-xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Modules" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
              productType.moduleCount,
              " lessons"
            ] })
          ] })
        ] })
      ] });
    case "Booking":
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 bg-muted/50 rounded-xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Session length" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
              productType.sessionDuration,
              " min"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 bg-muted/50 rounded-xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Scheduling" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: productType.calendarServiceName })
          ] })
        ] })
      ] });
    case "Subscription":
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 bg-muted/50 rounded-xl p-3 w-fit", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "w-4 h-4 text-primary flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Billing" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground capitalize", children: productType.billingInterval })
        ] })
      ] });
    case "DigitalDownload":
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 bg-muted/50 rounded-xl p-3 w-fit", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Includes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: productType.fileMetadata })
        ] })
      ] });
  }
}
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-6 pb-32 md:pb-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 md:p-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/6 rounded" })
    ] })
  ] });
}
function ProductDetail() {
  const { id } = useParams({ from: "/layout/product/$id" });
  const { data: product, isLoading, isError } = useProduct(id);
  const { mutate: recordClick } = useRecordProductClick();
  const { mutate: recordShare } = useRecordSocialShare();
  const displayProduct = product ?? sampleProduct;
  reactExports.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {});
  if (isError || !isLoading && product === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto text-center py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-7 h-7 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Product not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "This product may have been removed or the link is invalid." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", children: "Back to explore" }) })
    ] });
  }
  const descLines = displayProduct.description.split("\n");
  const ctaLabel = getCtaLabel(displayProduct.productType);
  const ctaIcon = getCtaIcon(displayProduct.productType);
  function handleCtaClick() {
    recordClick(displayProduct.id);
  }
  function handleShare(platform) {
    recordShare({ productId: displayProduct.id, platform });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto pb-28 md:pb-8", "data-ocid": "product-detail", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back to explore"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "bg-card rounded-2xl border border-border overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted overflow-hidden", children: displayProduct.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: displayProduct.imageUrl,
              alt: displayProduct.title,
              className: "w-full h-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-16 h-16 text-muted-foreground/30" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 md:p-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProductTypeBadge, { productType: displayProduct.productType }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1 text-xs font-normal", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3 h-3" }),
                Number(displayProduct.viewCount).toLocaleString(),
                " views"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1 text-xs font-normal", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3" }),
                Number(displayProduct.clickCount).toLocaleString(),
                " interested"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl text-foreground leading-snug mb-4", children: displayProduct.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductTypeDetails, { productType: displayProduct.productType }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 mb-6", children: descLines.map(
              (line, i) => line ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-muted-foreground leading-relaxed text-sm",
                  children: line
                },
                i
              ) : (
                // biome-ignore lint/suspicious/noArrayIndexKey: spacer lines have no stable ID
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2" }, i)
              )
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.35, delay: 0.15 },
                className: "card-elevated rounded-xl p-4 mb-6",
                "data-ocid": "product-share-section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4 text-primary shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Share this product" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SocialShareGroup,
                    {
                      url: typeof window !== "undefined" ? window.location.href : "",
                      title: `Check out "${displayProduct.title}" on ovel.io`,
                      onShare: handleShare,
                      showLabels: true
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { priceCents: displayProduct.price, size: "lg" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: displayProduct.productType.kind === "Subscription" ? `Billed ${displayProduct.productType.billingInterval}` : "One-time · Instant access" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/checkout/$id",
                  params: { id: displayProduct.id },
                  onClick: handleCtaClick,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "gap-2 font-bold text-base px-8 active:scale-95 transition-smooth",
                      "data-ocid": "product-detail-cta-desktop",
                      children: [
                        ctaIcon,
                        ctaLabel
                      ]
                    }
                  )
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border px-4 py-3 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { priceCents: displayProduct.price, size: "lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: displayProduct.title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/checkout/$id",
          params: { id: displayProduct.id },
          onClick: handleCtaClick,
          className: "flex-shrink-0",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "gap-2 font-bold px-6 active:scale-95 transition-smooth",
              "data-ocid": "product-detail-cta-mobile",
              children: [
                ctaIcon,
                ctaLabel
              ]
            }
          )
        }
      )
    ] })
  ] });
}
export {
  ProductDetail as default
};
