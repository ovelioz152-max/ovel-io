import { CreatorAvatar } from "@/components/shared/Avatar";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductTypeBadge } from "@/components/shared/ProductTypeBadge";
import { SkeletonGrid } from "@/components/shared/SkeletonCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCollection,
  useCreatorBySlug,
  useProductsByCreator,
  useRecordProductView,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { Product, ProductType } from "@/types";
import { Link, useParams, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Download,
  FolderOpen,
  RefreshCw,
  Search,
  ShoppingBag,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ── Filter Tabs ───────────────────────────────────────────────────────────────

type FilterTab =
  | "all"
  | "DigitalDownload"
  | "Course"
  | "Booking"
  | "Subscription";

const FILTER_TABS: { id: FilterTab; label: string; icon: React.ElementType }[] =
  [
    { id: "all", label: "All", icon: ShoppingBag },
    { id: "DigitalDownload", label: "Digital", icon: Download },
    { id: "Course", label: "Courses", icon: BookOpen },
    { id: "Booking", label: "Bookings", icon: Calendar },
    { id: "Subscription", label: "Subscriptions", icon: RefreshCw },
  ];

const CTA_LABELS: Record<string, string> = {
  DigitalDownload: "Buy Now",
  Course: "View Course",
  Booking: "Book Now",
  Subscription: "Subscribe",
};

function getCtaLabel(productType: ProductType): string {
  return CTA_LABELS[productType.kind] ?? "Get it";
}

// ── View Tracker ──────────────────────────────────────────────────────────────

function useViewTracker(productId: string) {
  const ref = useRef<HTMLDivElement>(null);
  const { mutate: recordView } = useRecordProductView();
  const tracked = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !tracked.current) {
          tracked.current = true;
          recordView(productId);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [productId, recordView]);

  return ref;
}

// ── Product Card ──────────────────────────────────────────────────────────────

function CollectionProductCard({ product }: { product: Product }) {
  const ref = useViewTracker(product.id);

  return (
    <div
      ref={ref}
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col"
      data-ocid="collection-product-card"
    >
      <div className="relative aspect-[4/3] bg-muted overflow-hidden shrink-0">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 via-primary/10 to-accent/10">
            <ShoppingBag className="w-10 h-10 text-primary/25" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <ProductTypeBadge productType={product.productType} />
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {product.title}
          </h3>
          {product.description && (
            <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/50 mt-auto">
          <PriceDisplay priceCents={product.price} size="md" />
          <Link to="/product/$id" params={{ id: product.id }}>
            <Button
              size="sm"
              className="gap-1 font-semibold text-xs px-3 active:scale-95 transition-smooth shrink-0"
              data-ocid="collection-product-cta"
            >
              {getCtaLabel(product.productType)}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function CollectionDetail() {
  const { slug, collectionId } = useParams({
    from: "/layout/creator/$slug/collection/$collectionId",
  });
  const router = useRouter();

  const { data: collection, isLoading: collectionLoading } = useCollection(
    Number(collectionId),
  );
  const { data: creator } = useCreatorBySlug(slug);
  const { data: allProducts = [], isLoading: productsLoading } =
    useProductsByCreator(slug);

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  // Filter products to those in this collection
  const collectionProducts = useMemo<Product[]>(() => {
    if (!collection) return [];
    return allProducts.filter(
      (p) => p.published && collection.productIds.includes(p.id),
    );
  }, [allProducts, collection]);

  const filtered = useMemo<Product[]>(() => {
    let result = collectionProducts;
    if (activeFilter !== "all") {
      result = result.filter((p) => p.productType.kind === activeFilter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    return result;
  }, [collectionProducts, activeFilter, search]);

  const handleFilterChange = useCallback((tab: FilterTab) => {
    setActiveFilter(tab);
  }, []);

  const isLoading = collectionLoading || productsLoading;

  // ── 404 ────────────────────────────────────────────────────────────────────
  if (!collectionLoading && collection === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-7 h-7 text-muted-foreground" />
          </div>
          <h2 className="font-display font-semibold text-xl text-foreground mb-2">
            Collection not found
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            This collection may have been removed or the link is invalid.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.history.back()}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="collection-detail">
      {/* ── Collection Hero Header ───────────────────────────────────────── */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-6">
          {/* Back nav */}
          <Button
            variant="ghost"
            size="sm"
            className="mb-5 gap-2 -ml-2 text-muted-foreground hover:text-foreground"
            onClick={() => router.history.back()}
            data-ocid="collection-back-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {creator?.displayName ?? slug}
          </Button>

          {collectionLoading ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton className="w-12 h-12 rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-6 w-48 rounded" />
                  <Skeleton className="h-4 w-64 rounded" />
                </div>
              </div>
            </div>
          ) : (
            collection && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="collection-header rounded-xl"
              >
                <div className="flex items-start gap-4">
                  {/* Icon / thumbnail */}
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                    {collection.featuredImage ? (
                      <img
                        src={collection.featuredImage}
                        alt={collection.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <FolderOpen className="w-7 h-7 text-primary" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h1 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                        {collection.name}
                      </h1>
                      {collection.isFeatured && (
                        <Badge
                          variant="secondary"
                          className="gap-1 text-xs shrink-0"
                        >
                          <Star className="w-3 h-3" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    {collection.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
                        {collection.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2.5">
                      <span className="text-xs text-muted-foreground">
                        {collection.productIds.length}{" "}
                        {collection.productIds.length === 1
                          ? "product"
                          : "products"}
                      </span>
                      {creator && (
                        <>
                          <span className="text-muted-foreground/40 text-xs">
                            ·
                          </span>
                          <Link
                            to="/creator/$slug"
                            params={{ slug }}
                            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                          >
                            <CreatorAvatar
                              src={creator.avatarUrl}
                              name={creator.displayName}
                              size="sm"
                              className="w-4 h-4"
                            />
                            {creator.displayName}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>

      {/* ── Sticky Search + Filters ──────────────────────────────────────── */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div
            className="relative flex-1 min-w-0"
            data-ocid="collection-search"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search in collection…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-muted border-transparent focus:bg-card focus:border-input transition-smooth"
            />
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none shrink-0"
            data-ocid="collection-filter-tabs"
          >
            {FILTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => handleFilterChange(tab.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-full text-sm font-medium whitespace-nowrap transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                  data-ocid={`collection-filter-tab-${tab.id}`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Product Grid ─────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {isLoading ? (
          <SkeletonGrid count={6} />
        ) : filtered.length > 0 ? (
          <>
            <p
              className="text-sm text-muted-foreground mb-4"
              data-ocid="collection-product-count"
            >
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
            <div
              className="grid grid-cols-2 md:grid-cols-3 gap-4"
              data-ocid="collection-product-grid"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                >
                  <CollectionProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="collection-empty-state"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              {search || activeFilter !== "all" ? (
                <Search className="w-7 h-7 text-muted-foreground" />
              ) : (
                <FolderOpen className="w-7 h-7 text-muted-foreground" />
              )}
            </div>
            <h3 className="font-display font-semibold text-lg text-foreground mb-1">
              {search || activeFilter !== "all"
                ? "No products match"
                : "This collection is empty"}
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              {search || activeFilter !== "all"
                ? "Try a different keyword or clear the filters."
                : "No products have been added to this collection yet."}
            </p>
            {(search || activeFilter !== "all") && (
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("all");
                }}
                data-ocid="collection-empty-clear"
              >
                Clear filters
              </Button>
            )}
          </div>
        )}
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="bg-muted/40 border-t border-border mt-8">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-smooth"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
