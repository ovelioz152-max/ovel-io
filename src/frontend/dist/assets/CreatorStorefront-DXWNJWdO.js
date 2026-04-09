import { c as createLucideIcon, R as React2, b as useParams, r as reactExports, j as jsxRuntimeExports, S as Skeleton, a as cn, B as Button, L as Link } from "./index-Du2f8b4d.js";
import { C as CreatorAvatar } from "./Avatar-Bl-bVWYS.js";
import { D as Download, B as BookOpen, C as Calendar, R as RefreshCw, P as ProductTypeBadge, a as PriceDisplay } from "./ProductTypeBadge-x1xJ7yW8.js";
import { S as Search, a as SkeletonGrid } from "./SkeletonCard-Cugz8jGV.js";
import { S as SocialShareGroup } from "./SocialShareButton-Dm_Hj2t2.js";
import { I as Input } from "./input-BydkMZnb.js";
import { u as useCreatorBySlug, a as useProductsByCreator, b as useCollectionsByCreator, c as useRecordProductView } from "./use-backend-BQCpm5y3.js";
import { S as ShoppingBag } from "./index-BNk4Kqm9.js";
import { m as motion } from "./proxy-BZDn5fWX.js";
import { L as Linkedin, S as Share2 } from "./twitter-Krmm3oov.js";
import { E as ExternalLink } from "./external-link-B2z3Ai24.js";
import { F as FolderOpen } from "./folder-open-BFL--xvq.js";
import "./avatar-BdobGQx4.js";
import "./badge-Dm039Ais.js";
import "./check-BdzNNUiT.js";
import "./copy-BthtvoYK.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]
];
const Instagram = createLucideIcon("instagram", __iconNode$2);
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
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
];
const Package = createLucideIcon("package", __iconNode$1);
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
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4"
    }
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]
];
const Youtube = createLucideIcon("youtube", __iconNode);
var DefaultContext = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
var IconContext = React2.createContext && /* @__PURE__ */ React2.createContext(DefaultContext);
var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /* @__PURE__ */ React2.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ React2.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = (conf) => {
    var {
      attr,
      size,
      title
    } = props, svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /* @__PURE__ */ React2.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /* @__PURE__ */ React2.createElement("title", null, title), props.children);
  };
  return IconContext !== void 0 ? /* @__PURE__ */ React2.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
}
function SiX(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" }, "child": [] }] })(props);
}
function SiTiktok(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" }, "child": [] }] })(props);
}
const FILTER_TABS = [
  { id: "all", label: "All", icon: ShoppingBag },
  { id: "DigitalDownload", label: "Digital", icon: Download },
  { id: "Course", label: "Courses", icon: BookOpen },
  { id: "Booking", label: "Bookings", icon: Calendar },
  { id: "Subscription", label: "Subscriptions", icon: RefreshCw }
];
const CTA_LABELS = {
  DigitalDownload: "Buy Now",
  Course: "View Course",
  Booking: "Book Now",
  Subscription: "Subscribe"
};
function getCtaLabel(productType) {
  return CTA_LABELS[productType.kind] ?? "Get it";
}
function useViewTracker(productId) {
  const ref = reactExports.useRef(null);
  const { mutate: recordView } = useRecordProductView();
  const tracked = reactExports.useRef(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !tracked.current) {
          tracked.current = true;
          recordView(productId);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [productId, recordView]);
  return ref;
}
function StorefrontCard({ product }) {
  const ref = useViewTracker(product.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: "group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col",
      "data-ocid": "storefront-product-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] bg-muted overflow-hidden shrink-0", children: [
          product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.imageUrl,
              alt: product.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 via-primary/10 to-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-10 h-10 text-primary/25" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductTypeBadge, { productType: product.productType }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200", children: product.title }),
            product.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed", children: product.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 pt-1 border-t border-border/50 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { priceCents: product.price, size: "md" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: { id: product.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "gap-1 font-semibold text-xs px-3 active:scale-95 transition-smooth shrink-0",
                "data-ocid": "storefront-product-cta",
                children: getCtaLabel(product.productType)
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
function SocialLinksBar({
  links
}) {
  const items = [
    {
      key: "twitter",
      icon: SiX,
      label: "Twitter / X",
      href: links.twitter ?? ""
    },
    {
      key: "instagram",
      icon: Instagram,
      label: "Instagram",
      href: links.instagram ?? ""
    },
    {
      key: "youtube",
      icon: Youtube,
      label: "YouTube",
      href: links.youtube ?? ""
    },
    {
      key: "tiktok",
      icon: SiTiktok,
      label: "TikTok",
      href: links.tiktok ?? ""
    },
    {
      key: "linkedin",
      icon: Linkedin,
      label: "LinkedIn",
      href: links.linkedin ?? ""
    },
    {
      key: "website",
      icon: ExternalLink,
      label: "Website",
      href: links.website ?? ""
    }
  ].filter((item) => !!item.href);
  if (items.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center justify-center gap-2 flex-wrap",
      "data-ocid": "social-links",
      children: items.map(({ key, icon: Icon, label, href }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": label,
          className: "flex items-center justify-center w-9 h-9 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
        },
        key
      ))
    }
  );
}
function ShareStoreButton({ slug }) {
  const [open, setOpen] = reactExports.useState(false);
  const storeUrl = typeof window !== "undefined" ? `${window.location.origin}/creator/${slug}` : `/creator/${slug}`;
  const shareTitle = "Check out this creator store on ovel.io";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "share-store-container", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((v) => !v),
        className: "inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground bg-muted rounded-lg hover:bg-secondary hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "aria-label": "Share this store",
        "data-ocid": "share-store-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Share" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "fixed inset-0 z-30",
          onClick: () => setOpen(false),
          onKeyDown: (e) => e.key === "Escape" && setOpen(false),
          role: "presentation",
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 6, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.15 },
          className: "absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 bg-card border border-border rounded-xl shadow-lg p-3 w-64",
          "data-ocid": "share-store-popover",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2.5 font-medium", children: "Share this store" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SocialShareGroup,
              {
                url: storeUrl,
                title: shareTitle,
                platforms: ["twitter", "facebook", "linkedin", "copy"],
                showLabels: true,
                className: "flex-col gap-1.5"
              }
            )
          ]
        }
      )
    ] })
  ] });
}
function CollectionCard({
  collection,
  products,
  slug
}) {
  var _a;
  const collectionProducts = products.filter((p) => collection.productIds.includes(p.id)).slice(0, 3);
  const thumbnail = collection.featuredImage ?? ((_a = collectionProducts.find((p) => !!p.imageUrl)) == null ? void 0 : _a.imageUrl);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/creator/$slug/collection/$collectionId",
      params: { slug, collectionId: String(collection.id) },
      className: "block",
      "data-ocid": "collection-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-interactive group p-0 overflow-hidden rounded-xl flex flex-col min-w-[200px] sm:min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-20 bg-gradient-to-br from-primary/8 via-primary/5 to-muted overflow-hidden shrink-0", children: [
          thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: thumbnail,
              alt: collection.name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-8 h-8 text-primary/20" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col gap-2 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors", children: collection.name }),
            collection.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 mt-0.5", children: collection.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-1.5", children: collectionProducts.slice(0, 3).map(
                (p) => p.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: p.imageUrl,
                    alt: p.title,
                    className: "w-5 h-5 rounded-full object-cover border-2 border-card"
                  },
                  p.id
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-5 h-5 rounded-full bg-muted border-2 border-card flex items-center justify-center",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-2.5 h-2.5 text-muted-foreground" })
                  },
                  p.id
                )
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                collection.productIds.length,
                " ",
                collection.productIds.length === 1 ? "product" : "products"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" })
          ] })
        ] })
      ] })
    }
  );
}
function FeaturedCollectionBanner({
  collection,
  products,
  slug
}) {
  var _a;
  const collectionProducts = products.filter((p) => collection.productIds.includes(p.id) && p.published).slice(0, 3);
  const thumbnail = collection.featuredImage ?? ((_a = collectionProducts.find((p) => !!p.imageUrl)) == null ? void 0 : _a.imageUrl);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/creator/$slug/collection/$collectionId",
      params: { slug, collectionId: String(collection.id) },
      "data-ocid": "featured-collection-banner",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4 },
          className: "card-interactive group relative overflow-hidden rounded-2xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
              thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: thumbnail,
                  alt: "",
                  className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-15"
                }
              ) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/5" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center gap-4 p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-6 h-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary uppercase tracking-wider", children: "Featured Collection" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base group-hover:text-primary transition-colors line-clamp-1", children: collection.name }),
                collection.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 mt-0.5", children: collection.description })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex flex-col items-end gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-1.5", children: collectionProducts.slice(0, 3).map(
                  (p) => p.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: p.imageUrl,
                      alt: p.title,
                      className: "w-6 h-6 rounded-full object-cover border-2 border-card"
                    },
                    p.id
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-6 h-6 rounded-full bg-muted border-2 border-card"
                    },
                    p.id
                  )
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  collection.productIds.length,
                  " products"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "shrink-0 w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" })
            ] })
          ]
        }
      )
    }
  );
}
function CollectionsSection({
  collections,
  products,
  slug
}) {
  if (collections.length === 0) return null;
  const featured = collections.find((c) => c.isFeatured);
  const others = collections.filter((c) => !c.isFeatured).sort((a, b) => a.sortOrder - b.sortOrder);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.section,
    {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4 },
      className: "border-t border-border/60 pt-8",
      "data-ocid": "collections-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Collections" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            collections.length,
            " ",
            collections.length === 1 ? "collection" : "collections"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          featured && /* @__PURE__ */ jsxRuntimeExports.jsx(
            FeaturedCollectionBanner,
            {
              collection: featured,
              products,
              slug
            }
          ),
          others.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-3 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 sm:overflow-visible",
              "data-ocid": "collection-row",
              children: others.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, x: 12 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true },
                  transition: { delay: i * 0.07, duration: 0.3 },
                  className: "flex-shrink-0 w-[200px] sm:w-auto sm:flex-shrink",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CollectionCard,
                    {
                      collection: c,
                      products,
                      slug
                    }
                  )
                },
                c.id
              ))
            }
          )
        ] })
      ]
    }
  );
}
function CreatorStorefront() {
  const { slug } = useParams({ from: "/layout/creator/$slug" });
  const { data: creator, isLoading: creatorLoading } = useCreatorBySlug(slug);
  const { data: allProducts = [], isLoading: productsLoading } = useProductsByCreator(slug);
  const { data: collections = [], isLoading: collectionsLoading } = useCollectionsByCreator((creator == null ? void 0 : creator.principal) ?? "");
  const [search, setSearch] = reactExports.useState("");
  const [activeFilter, setActiveFilter] = reactExports.useState("all");
  const published = reactExports.useMemo(
    () => allProducts.filter((p) => p.published),
    [allProducts]
  );
  const filtered = reactExports.useMemo(() => {
    let result = published;
    if (activeFilter !== "all") {
      result = result.filter((p) => p.productType.kind === activeFilter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [published, activeFilter, search]);
  const handleFilterChange = reactExports.useCallback((tab) => {
    setActiveFilter(tab);
  }, []);
  if (!creatorLoading && creator === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-9 h-9 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Store not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mx-auto", children: "The creator store you're looking for doesn't exist or may have moved." })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "creator-storefront", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 py-10 flex flex-col items-center text-center gap-5", children: creatorLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-24 h-24 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 w-full flex flex-col items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-48 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-72 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-56 rounded" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["s1", "s2", "s3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-full" }, k)) })
    ] }) : creator && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex flex-col items-center gap-4 w-full",
        children: [
          creator.logoUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.92 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.35, delay: 0.05 },
              className: "flex items-center gap-3 mb-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: creator.logoUrl,
                    alt: `${creator.displayName} logo`,
                    className: "max-h-[64px] max-w-[64px] w-auto h-auto object-contain",
                    "data-ocid": "creator-brand-logo"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground",
                    style: creator.primaryColor ? { color: creator.primaryColor } : void 0,
                    "data-ocid": "creator-brand-name",
                    children: "ovel.io"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CreatorAvatar,
            {
              src: creator.avatarUrl,
              name: creator.displayName,
              size: "xl",
              className: "w-24 h-24 ring-4 ring-background shadow-lg"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight", children: creator.displayName }),
            creator.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg text-sm sm:text-base leading-relaxed mx-auto", children: creator.bio })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SocialLinksBar, { links: creator.socialLinks }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShareStoreButton, { slug }) })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative flex-1 min-w-0",
          "data-ocid": "storefront-search",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search products…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9 bg-muted border-transparent focus:bg-card focus:border-input transition-smooth"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none shrink-0",
          "data-ocid": "filter-tabs",
          children: FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => handleFilterChange(tab.id),
                "aria-pressed": isActive,
                className: cn(
                  "inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-full text-sm font-medium whitespace-nowrap transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
                ),
                "data-ocid": `filter-tab-${tab.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 shrink-0" }),
                  tab.label
                ]
              },
              tab.id
            );
          })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 space-y-10", children: [
      !collectionsLoading && collections.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        CollectionsSection,
        {
          collections,
          products: allProducts,
          slug
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "products-section", children: [
        collections.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground mb-4", children: "Products" }),
        productsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonGrid, { count: 6 }) : filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-4", children: [
            filtered.length,
            " ",
            filtered.length === 1 ? "product" : "products"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 md:grid-cols-3 gap-4",
              "data-ocid": "product-grid",
              children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: i * 0.06, duration: 0.35 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(StorefrontCard, { product })
                },
                product.id
              ))
            }
          )
        ] }) : (
          /* ── Empty State ──────────────────────────────────────────── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-20 text-center",
              "data-ocid": "empty-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground mb-1", children: search || activeFilter !== "all" ? "No products match" : "No products yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: search || activeFilter !== "all" ? "Try a different keyword or clear the filters." : "This creator hasn't published any products yet. Check back soon!" }),
                (search || activeFilter !== "all") && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "mt-5",
                    onClick: () => {
                      setSearch("");
                      setActiveFilter("all");
                    },
                    "data-ocid": "empty-state-clear",
                    children: "Clear filters"
                  }
                )
              ]
            }
          )
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-muted/40 border-t border-border mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-6 text-center text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "underline underline-offset-2 hover:text-foreground transition-smooth",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
export {
  CreatorStorefront as default
};
