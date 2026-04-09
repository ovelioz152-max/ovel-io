import { CreatorAvatar } from "@/components/shared/Avatar";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductTypeBadge } from "@/components/shared/ProductTypeBadge";
import { SkeletonGrid } from "@/components/shared/SkeletonCard";
import { SocialShareGroup } from "@/components/shared/SocialShareButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCollectionsByCreator,
  useCreatorBySlug,
  useProductsByCreator,
  useRecordProductView,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { Collection, Product, ProductType } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Download,
  ExternalLink,
  FolderOpen,
  Instagram,
  Linkedin,
  Package,
  RefreshCw,
  Search,
  Share2,
  ShoppingBag,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SiTiktok, SiX } from "react-icons/si";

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

// ── View Tracker Hook ─────────────────────────────────────────────────────────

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

// ── Storefront Product Card ───────────────────────────────────────────────────

function StorefrontCard({ product }: { product: Product }) {
  const ref = useViewTracker(product.id);

  return (
    <div
      ref={ref}
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col"
      data-ocid="storefront-product-card"
    >
      {/* Thumbnail */}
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

      {/* Content */}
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
              data-ocid="storefront-product-cta"
            >
              {getCtaLabel(product.productType)}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Social Links Bar ──────────────────────────────────────────────────────────

interface SocialItem {
  key: string;
  icon: React.ElementType;
  label: string;
  href: string;
}

function SocialLinksBar({
  links,
}: {
  links: {
    twitter?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    website?: string;
    linkedin?: string;
  };
}) {
  const items: SocialItem[] = [
    {
      key: "twitter",
      icon: SiX,
      label: "Twitter / X",
      href: links.twitter ?? "",
    },
    {
      key: "instagram",
      icon: Instagram,
      label: "Instagram",
      href: links.instagram ?? "",
    },
    {
      key: "youtube",
      icon: Youtube,
      label: "YouTube",
      href: links.youtube ?? "",
    },
    {
      key: "tiktok",
      icon: SiTiktok,
      label: "TikTok",
      href: links.tiktok ?? "",
    },
    {
      key: "linkedin",
      icon: Linkedin,
      label: "LinkedIn",
      href: links.linkedin ?? "",
    },
    {
      key: "website",
      icon: ExternalLink,
      label: "Website",
      href: links.website ?? "",
    },
  ].filter((item) => !!item.href);

  if (items.length === 0) return null;

  return (
    <div
      className="flex items-center justify-center gap-2 flex-wrap"
      data-ocid="social-links"
    >
      {items.map(({ key, icon: Icon, label, href }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
    </div>
  );
}

// ── Share Store Button ────────────────────────────────────────────────────────

function ShareStoreButton({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const storeUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/creator/${slug}`
      : `/creator/${slug}`;
  const shareTitle = "Check out this creator store on ovel.io";

  return (
    <div className="relative" data-ocid="share-store-container">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground bg-muted rounded-lg hover:bg-secondary hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Share this store"
        data-ocid="share-store-btn"
      >
        <Share2 className="w-4 h-4 shrink-0" />
        <span>Share</span>
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            role="presentation"
            aria-hidden="true"
          />
          {/* Popover */}
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 bg-card border border-border rounded-xl shadow-lg p-3 w-64"
            data-ocid="share-store-popover"
          >
            <p className="text-xs text-muted-foreground mb-2.5 font-medium">
              Share this store
            </p>
            <SocialShareGroup
              url={storeUrl}
              title={shareTitle}
              platforms={["twitter", "facebook", "linkedin", "copy"]}
              showLabels
              className="flex-col gap-1.5"
            />
          </motion.div>
        </>
      )}
    </div>
  );
}

// ── Collection Card ────────────────────────────────────────────────────────────

function CollectionCard({
  collection,
  products,
  slug,
}: {
  collection: Collection;
  products: Product[];
  slug: string;
}) {
  const collectionProducts = products
    .filter((p) => collection.productIds.includes(p.id))
    .slice(0, 3);

  const thumbnail =
    collection.featuredImage ??
    collectionProducts.find((p) => !!p.imageUrl)?.imageUrl;

  return (
    <Link
      to="/creator/$slug/collection/$collectionId"
      params={{ slug, collectionId: String(collection.id) }}
      className="block"
      data-ocid="collection-card"
    >
      <div className="card-interactive group p-0 overflow-hidden rounded-xl flex flex-col min-w-[200px] sm:min-w-0">
        {/* Thumbnail strip */}
        <div className="relative h-20 bg-gradient-to-br from-primary/8 via-primary/5 to-muted overflow-hidden shrink-0">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={collection.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <FolderOpen className="w-8 h-8 text-primary/20" />
            </div>
          )}
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-3 flex flex-col gap-2 flex-1">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {collection.name}
            </h3>
            {collection.description && (
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {collection.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-1.5">
              {/* Mini product thumbnails */}
              <div className="flex -space-x-1.5">
                {collectionProducts.slice(0, 3).map((p) =>
                  p.imageUrl ? (
                    <img
                      key={p.id}
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-5 h-5 rounded-full object-cover border-2 border-card"
                    />
                  ) : (
                    <div
                      key={p.id}
                      className="w-5 h-5 rounded-full bg-muted border-2 border-card flex items-center justify-center"
                    >
                      <Package className="w-2.5 h-2.5 text-muted-foreground" />
                    </div>
                  ),
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {collection.productIds.length}{" "}
                {collection.productIds.length === 1 ? "product" : "products"}
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── Featured Collection Banner ─────────────────────────────────────────────────

function FeaturedCollectionBanner({
  collection,
  products,
  slug,
}: {
  collection: Collection;
  products: Product[];
  slug: string;
}) {
  const collectionProducts = products
    .filter((p) => collection.productIds.includes(p.id) && p.published)
    .slice(0, 3);

  const thumbnail =
    collection.featuredImage ??
    collectionProducts.find((p) => !!p.imageUrl)?.imageUrl;

  return (
    <Link
      to="/creator/$slug/collection/$collectionId"
      params={{ slug, collectionId: String(collection.id) }}
      data-ocid="featured-collection-banner"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="card-interactive group relative overflow-hidden rounded-2xl"
      >
        {/* Background image or gradient */}
        <div className="absolute inset-0">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-15"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/5" />
        </div>

        <div className="relative flex items-center gap-4 p-5">
          {/* Icon */}
          <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
            <FolderOpen className="w-6 h-6 text-primary" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Featured Collection
              </span>
            </div>
            <h3 className="font-display font-bold text-foreground text-base group-hover:text-primary transition-colors line-clamp-1">
              {collection.name}
            </h3>
            {collection.description && (
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {collection.description}
              </p>
            )}
          </div>

          {/* Product count + mini thumbs */}
          <div className="shrink-0 flex flex-col items-end gap-1">
            <div className="flex -space-x-1.5">
              {collectionProducts
                .slice(0, 3)
                .map((p) =>
                  p.imageUrl ? (
                    <img
                      key={p.id}
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-6 h-6 rounded-full object-cover border-2 border-card"
                    />
                  ) : (
                    <div
                      key={p.id}
                      className="w-6 h-6 rounded-full bg-muted border-2 border-card"
                    />
                  ),
                )}
            </div>
            <span className="text-xs text-muted-foreground">
              {collection.productIds.length} products
            </span>
          </div>

          <ChevronRight className="shrink-0 w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
        </div>
      </motion.div>
    </Link>
  );
}

// ── Collections Section ────────────────────────────────────────────────────────

function CollectionsSection({
  collections,
  products,
  slug,
}: {
  collections: Collection[];
  products: Product[];
  slug: string;
}) {
  if (collections.length === 0) return null;

  const featured = collections.find((c) => c.isFeatured);
  const others = collections
    .filter((c) => !c.isFeatured)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="border-t border-border/60 pt-8"
      data-ocid="collections-section"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-lg text-foreground">
          Collections
        </h2>
        <span className="text-xs text-muted-foreground">
          {collections.length}{" "}
          {collections.length === 1 ? "collection" : "collections"}
        </span>
      </div>

      <div className="space-y-4">
        {/* Featured collection banner */}
        {featured && (
          <FeaturedCollectionBanner
            collection={featured}
            products={products}
            slug={slug}
          />
        )}

        {/* Horizontal scrollable row for others */}
        {others.length > 0 && (
          <div
            className="flex gap-3 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 sm:overflow-visible"
            data-ocid="collection-row"
          >
            {others.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
                className="flex-shrink-0 w-[200px] sm:w-auto sm:flex-shrink"
              >
                <CollectionCard
                  collection={c}
                  products={products}
                  slug={slug}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function CreatorStorefront() {
  const { slug } = useParams({ from: "/layout/creator/$slug" });
  const { data: creator, isLoading: creatorLoading } = useCreatorBySlug(slug);
  const { data: allProducts = [], isLoading: productsLoading } =
    useProductsByCreator(slug);
  const { data: collections = [], isLoading: collectionsLoading } =
    useCollectionsByCreator((creator?.principal as unknown as string) ?? "");

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const published = useMemo(
    () => allProducts.filter((p) => p.published),
    [allProducts],
  );

  const filtered = useMemo(() => {
    let result = published;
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
  }, [published, activeFilter, search]);

  const handleFilterChange = useCallback((tab: FilterTab) => {
    setActiveFilter(tab);
  }, []);

  // ── 404 State ──────────────────────────────────────────────────────────────
  if (!creatorLoading && creator === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-9 h-9 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Store not found
          </h1>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            The creator store you're looking for doesn't exist or may have
            moved.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="creator-storefront">
      {/* ── Creator Hero Header ──────────────────────────────────────────── */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-10 flex flex-col items-center text-center gap-5">
          {creatorLoading ? (
            <>
              <Skeleton className="w-24 h-24 rounded-full" />
              <div className="space-y-2 w-full flex flex-col items-center">
                <Skeleton className="h-7 w-48 rounded" />
                <Skeleton className="h-4 w-72 rounded" />
                <Skeleton className="h-4 w-56 rounded" />
              </div>
              <div className="flex gap-2">
                {["s1", "s2", "s3"].map((k) => (
                  <Skeleton key={k} className="w-9 h-9 rounded-full" />
                ))}
              </div>
            </>
          ) : (
            creator && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-4 w-full"
              >
                {/* Brand Logo + Name */}
                {creator.logoUrl && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: 0.05 }}
                    className="flex items-center gap-3 mb-1"
                  >
                    <img
                      src={creator.logoUrl}
                      alt={`${creator.displayName} logo`}
                      className="max-h-[64px] max-w-[64px] w-auto h-auto object-contain"
                      data-ocid="creator-brand-logo"
                    />
                    <span
                      className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
                      style={
                        creator.primaryColor
                          ? { color: creator.primaryColor }
                          : undefined
                      }
                      data-ocid="creator-brand-name"
                    >
                      ovel.io
                    </span>
                  </motion.div>
                )}
                <CreatorAvatar
                  src={creator.avatarUrl}
                  name={creator.displayName}
                  size="xl"
                  className="w-24 h-24 ring-4 ring-background shadow-lg"
                />
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                    {creator.displayName}
                  </h1>
                  {creator.bio && (
                    <p className="text-muted-foreground max-w-lg text-sm sm:text-base leading-relaxed mx-auto">
                      {creator.bio}
                    </p>
                  )}
                </div>
                <SocialLinksBar links={creator.socialLinks} />

                {/* Share this store */}
                <div className="mt-1">
                  <ShareStoreButton slug={slug} />
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>

      {/* ── Sticky Search + Filters ──────────────────────────────────────── */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          {/* Search */}
          <div
            className="relative flex-1 min-w-0"
            data-ocid="storefront-search"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-muted border-transparent focus:bg-card focus:border-input transition-smooth"
            />
          </div>

          {/* Filter Tabs */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none shrink-0"
            data-ocid="filter-tabs"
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
                  data-ocid={`filter-tab-${tab.id}`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* ── Collections Section ──────────────────────────────────────── */}
        {!collectionsLoading && collections.length > 0 && (
          <CollectionsSection
            collections={collections}
            products={allProducts}
            slug={slug}
          />
        )}

        {/* ── Product Grid ─────────────────────────────────────────────── */}
        <section data-ocid="products-section">
          {collections.length > 0 && (
            <h2 className="font-display font-bold text-lg text-foreground mb-4">
              Products
            </h2>
          )}

          {productsLoading ? (
            <SkeletonGrid count={6} />
          ) : filtered.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground mb-4">
                {filtered.length}{" "}
                {filtered.length === 1 ? "product" : "products"}
              </p>
              <div
                className="grid grid-cols-2 md:grid-cols-3 gap-4"
                data-ocid="product-grid"
              >
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                  >
                    <StorefrontCard product={product} />
                  </motion.div>
                ))}
              </div>
            </>
          ) : (
            /* ── Empty State ──────────────────────────────────────────── */
            <div
              className="flex flex-col items-center justify-center py-20 text-center"
              data-ocid="empty-state"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                {search || activeFilter !== "all"
                  ? "No products match"
                  : "No products yet"}
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                {search || activeFilter !== "all"
                  ? "Try a different keyword or clear the filters."
                  : "This creator hasn't published any products yet. Check back soon!"}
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
                  data-ocid="empty-state-clear"
                >
                  Clear filters
                </Button>
              )}
            </div>
          )}
        </section>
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
