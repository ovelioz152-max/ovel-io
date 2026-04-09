import { b as useParams, d as useRouter, r as reactExports, j as jsxRuntimeExports, B as Button, S as Skeleton, L as Link, a as cn } from "./index-Du2f8b4d.js";
import { C as CreatorAvatar } from "./Avatar-Bl-bVWYS.js";
import { D as Download, B as BookOpen, C as Calendar, R as RefreshCw, P as ProductTypeBadge, a as PriceDisplay } from "./ProductTypeBadge-x1xJ7yW8.js";
import { S as Search, a as SkeletonGrid } from "./SkeletonCard-Cugz8jGV.js";
import { B as Badge } from "./badge-Dm039Ais.js";
import { I as Input } from "./input-BydkMZnb.js";
import { h as useCollection, u as useCreatorBySlug, a as useProductsByCreator, c as useRecordProductView } from "./use-backend-BQCpm5y3.js";
import { F as FolderOpen } from "./folder-open-BFL--xvq.js";
import { A as ArrowLeft } from "./arrow-left-DHlZMCFj.js";
import { m as motion } from "./proxy-BZDn5fWX.js";
import { S as Star } from "./star-C2thiL7a.js";
import { S as ShoppingBag } from "./index-BNk4Kqm9.js";
import "./avatar-BdobGQx4.js";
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
function CollectionProductCard({ product }) {
  const ref = useViewTracker(product.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: "group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col",
      "data-ocid": "collection-product-card",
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
                "data-ocid": "collection-product-cta",
                children: getCtaLabel(product.productType)
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
function CollectionDetail() {
  const { slug, collectionId } = useParams({
    from: "/layout/creator/$slug/collection/$collectionId"
  });
  const router = useRouter();
  const { data: collection, isLoading: collectionLoading } = useCollection(
    Number(collectionId)
  );
  const { data: creator } = useCreatorBySlug(slug);
  const { data: allProducts = [], isLoading: productsLoading } = useProductsByCreator(slug);
  const [search, setSearch] = reactExports.useState("");
  const [activeFilter, setActiveFilter] = reactExports.useState("all");
  const collectionProducts = reactExports.useMemo(() => {
    if (!collection) return [];
    return allProducts.filter(
      (p) => p.published && collection.productIds.includes(p.id)
    );
  }, [allProducts, collection]);
  const filtered = reactExports.useMemo(() => {
    let result = collectionProducts;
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
  }, [collectionProducts, activeFilter, search]);
  const handleFilterChange = reactExports.useCallback((tab) => {
    setActiveFilter(tab);
  }, []);
  const isLoading = collectionLoading || productsLoading;
  if (!collectionLoading && collection === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-7 h-7 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground mb-2", children: "Collection not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "This collection may have been removed or the link is invalid." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => router.history.back(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
            "Go back"
          ]
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "collection-detail", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "mb-5 gap-2 -ml-2 text-muted-foreground hover:text-foreground",
          onClick: () => router.history.back(),
          "data-ocid": "collection-back-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "Back to ",
            (creator == null ? void 0 : creator.displayName) ?? slug
          ]
        }
      ),
      collectionLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48 rounded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64 rounded" })
        ] })
      ] }) }) : collection && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35 },
          className: "collection-header rounded-xl",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-14 h-14 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center", children: collection.featuredImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: collection.featuredImage,
                alt: collection.name,
                className: "w-full h-full object-cover rounded-xl"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-7 h-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl sm:text-2xl text-foreground", children: collection.name }),
                collection.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "secondary",
                    className: "gap-1 text-xs shrink-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3" }),
                      "Featured"
                    ]
                  }
                )
              ] }),
              collection.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-prose", children: collection.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  collection.productIds.length,
                  " ",
                  collection.productIds.length === 1 ? "product" : "products"
                ] }),
                creator && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-xs", children: "·" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/creator/$slug",
                      params: { slug },
                      className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          CreatorAvatar,
                          {
                            src: creator.avatarUrl,
                            name: creator.displayName,
                            size: "sm",
                            className: "w-4 h-4"
                          }
                        ),
                        creator.displayName
                      ]
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative flex-1 min-w-0",
          "data-ocid": "collection-search",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search in collection…",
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
          "data-ocid": "collection-filter-tabs",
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
                "data-ocid": `collection-filter-tab-${tab.id}`,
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonGrid, { count: 6 }) : filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "p",
        {
          className: "text-sm text-muted-foreground mb-4",
          "data-ocid": "collection-product-count",
          children: [
            filtered.length,
            " ",
            filtered.length === 1 ? "product" : "products"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 md:grid-cols-3 gap-4",
          "data-ocid": "collection-product-grid",
          children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.06, duration: 0.35 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CollectionProductCard, { product })
            },
            product.id
          ))
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "collection-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: search || activeFilter !== "all" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground mb-1", children: search || activeFilter !== "all" ? "No products match" : "This collection is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: search || activeFilter !== "all" ? "Try a different keyword or clear the filters." : "No products have been added to this collection yet." }),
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
              "data-ocid": "collection-empty-clear",
              children: "Clear filters"
            }
          )
        ]
      }
    ) }),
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
  CollectionDetail as default
};
