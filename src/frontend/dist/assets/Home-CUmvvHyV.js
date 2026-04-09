import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button, a as cn, u as useAuth } from "./index-CtB9dOtW.js";
import { C as CreatorAvatar } from "./Avatar-CDhXzL-O.js";
import { C as Card, a as CardContent } from "./card-DUa7Ol4M.js";
import { P as ProductTypeBadge, a as PriceDisplay } from "./ProductTypeBadge-VKQO6Dfe.js";
import { S as ShoppingBag } from "./index-BpLfpZil.js";
import { B as Badge } from "./badge-BkqG7FKv.js";
import { m as motion } from "./proxy-CrRcTGez.js";
import { A as ArrowRight } from "./arrow-right-CD9Bfg10.js";
import { D as DollarSign, T as TrendingUp } from "./trending-up-SudcvfJW.js";
import { Z as Zap } from "./zap-CsjzP7xy.js";
import "./avatar-Bx-B0yQD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$2);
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function ProductCard({
  product,
  className,
  showCTA = true
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: cn(
        "group overflow-hidden border border-border hover:border-primary/30 hover:shadow-card transition-smooth cursor-pointer",
        className
      ),
      "data-ocid": "product-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/9] bg-muted overflow-hidden", children: [
          product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.imageUrl,
              alt: product.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-10 h-10 text-primary/30" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductTypeBadge, { productType: product.productType }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground line-clamp-2 leading-snug mb-1 group-hover:text-primary transition-smooth", children: product.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { priceCents: product.price, size: "md" }),
            showCTA && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: { id: product.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "gap-1.5 font-semibold active:scale-95 transition-smooth",
                "data-ocid": "product-card-cta",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3.5 h-3.5" }),
                  "Get it"
                ]
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
const sampleProducts = [
  {
    id: "1",
    creatorId: {},
    productType: {
      kind: "DigitalDownload",
      fileMetadata: "PDF + Templates"
    },
    title: "Complete Brand Identity Kit for Creators",
    description: "Everything you need to launch a professional brand — logo templates, color palettes, social media kits, and detailed guidelines.",
    price: BigInt(2900),
    imageUrl: "/assets/generated/product-brand-kit.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(1204),
    clickCount: BigInt(312),
    createdAt: BigInt(0),
    updatedAt: BigInt(0)
  },
  {
    id: "2",
    creatorId: {},
    productType: {
      kind: "Course",
      duration: "6h 30m",
      moduleCount: 12
    },
    title: "Notion Masterclass: Build Your Second Brain",
    description: "A step-by-step course teaching you to use Notion as a full productivity OS — templates, workflows, and integrations included.",
    price: BigInt(4900),
    imageUrl: "/assets/generated/product-notion-course.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(2891),
    clickCount: BigInt(743),
    createdAt: BigInt(0),
    updatedAt: BigInt(0)
  },
  {
    id: "3",
    creatorId: {},
    productType: {
      kind: "Booking",
      sessionDuration: 60,
      calendarServiceName: "Calendly"
    },
    title: "1:1 Creator Coaching Session",
    description: "60-minute strategy call to help you grow your audience, monetize your skills, and build sustainable creative income.",
    price: BigInt(14900),
    imageUrl: "/assets/generated/product-coaching.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(567),
    clickCount: BigInt(189),
    createdAt: BigInt(0),
    updatedAt: BigInt(0)
  },
  {
    id: "4",
    creatorId: {},
    productType: {
      kind: "Subscription",
      billingInterval: "monthly",
      stripeProductId: "prod_123"
    },
    title: "The Creator's Weekly — Premium Newsletter",
    description: "Weekly deep-dives on monetization strategies, platform trends, and tools used by top creators. 3,400+ subscribers.",
    price: BigInt(999),
    imageUrl: "/assets/generated/product-newsletter.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(4120),
    clickCount: BigInt(1205),
    createdAt: BigInt(0),
    updatedAt: BigInt(0)
  }
];
const featuredCreators = [
  {
    name: "Maya Chen",
    role: "Notion Expert & Educator",
    slug: "maya-chen",
    earnings: "$18,400"
  },
  {
    name: "Jake Rivera",
    role: "Branding Designer",
    slug: "jake-rivera",
    earnings: "$31,200"
  },
  {
    name: "Priya Nair",
    role: "Productivity Coach",
    slug: "priya-nair",
    earnings: "$9,800"
  }
];
const statsData = [
  { icon: Users, label: "Active Creators", value: "12,400+" },
  { icon: DollarSign, label: "Creator Earnings", value: "$4.2M+" },
  { icon: ShoppingBag, label: "Products Sold", value: "89,000+" },
  { icon: Globe, label: "Countries", value: "94" }
];
const featureItems = [
  {
    icon: Zap,
    title: "Launch in minutes",
    desc: "Set up your storefront, add products, and start selling — no code required."
  },
  {
    icon: TrendingUp,
    title: "Built-in analytics",
    desc: "Track views, clicks, and revenue. See what's working and double down."
  },
  {
    icon: Star,
    title: "All product types",
    desc: "Sell digital downloads, courses, coaching sessions, or subscriptions from one place."
  }
];
function Home() {
  const { isAuthenticated, login, isLoading } = useAuth();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "-mx-4 -my-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative bg-card border-b border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-20 md:py-28 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "mb-5 border-primary/30 text-primary bg-primary/5 gap-1.5 px-3 py-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-primary" }),
                  "The creator storefront built different"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl md:text-6xl text-foreground leading-tight tracking-tight mb-5", children: [
              "Your knowledge.",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Your income." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8", children: "Create a stunning storefront and sell digital products, courses, coaching, and subscriptions — all from one link." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-3", children: [
              isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "w-full sm:w-auto gap-2 font-semibold text-base px-8 active:scale-95 transition-smooth",
                  "data-ocid": "hero-cta",
                  children: [
                    "Go to Dashboard",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ]
                }
              ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  onClick: login,
                  disabled: isLoading,
                  className: "w-full sm:w-auto gap-2 font-semibold text-base px-8 active:scale-95 transition-smooth",
                  "data-ocid": "hero-cta",
                  children: [
                    "Start selling for free",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/creator/$slug", params: { slug: "maya-chen" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto font-semibold text-base px-8",
                  children: "See a demo store"
                }
              ) })
            ] })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6", children: statsData.map((stat, i) => {
      const Icon = stat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.08, duration: 0.4 },
          className: "text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
          ]
        },
        stat.label
      );
    }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground", children: "Trending products" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Handpicked from top creators this week" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: sampleProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.07, duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
        },
        product.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-3", children: "Everything you need to sell" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "ovel.io gives creators the tools to monetize their expertise without the complexity." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: featureItems.map((item, i) => {
        const Icon = item.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.97 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            transition: { delay: i * 0.1, duration: 0.4 },
            className: "bg-card rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-card transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: item.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: item.desc })
            ]
          },
          item.title
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-3", children: "Top creators on ovel.io" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Real people, real businesses." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: featuredCreators.map((creator, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -10 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/creator/$slug",
              params: { slug: creator.slug },
              className: "block bg-card rounded-xl border border-border p-5 hover:border-primary/30 hover:shadow-card transition-smooth group",
              "data-ocid": "creator-card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreatorAvatar, { name: creator.name, size: "lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground truncate group-hover:text-primary transition-smooth", children: creator.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: creator.role })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Total earned" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: creator.earnings })
                ] })
              ]
            }
          )
        },
        creator.slug
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-4", children: "Ready to monetize your expertise?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto", children: "Join 12,400+ creators already selling on ovel.io. It's free to get started." }),
          !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              onClick: login,
              disabled: isLoading,
              className: "bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold text-base px-10 active:scale-95 transition-smooth gap-2",
              "data-ocid": "banner-cta",
              children: [
                "Create your free store",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  Home as default
};
