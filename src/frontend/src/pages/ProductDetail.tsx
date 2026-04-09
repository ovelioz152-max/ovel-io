import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductTypeBadge } from "@/components/shared/ProductTypeBadge";
import { SocialShareGroup } from "@/components/shared/SocialShareButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useProduct,
  useRecordProductClick,
  useRecordSocialShare,
} from "@/hooks/use-backend";
import type { Product, ProductId, ProductType, SocialPlatform } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Download,
  Eye,
  FileText,
  Layers,
  RefreshCcw,
  Share2,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

// ── Sample fallback ───────────────────────────────────────────────────────────

const sampleProduct: Product = {
  id: "1",
  creatorId: {} as never,
  productType: {
    kind: "Course",
    duration: "6 hours",
    moduleCount: 12,
  } satisfies ProductType,
  title: "Complete Brand Identity Kit for Creators",
  description:
    "Everything you need to launch a professional brand — logo templates, color palettes, social media kits, and detailed usage guidelines.\n\nIncludes:\n• 40+ Canva templates\n• Brand strategy workbook (28 pages)\n• Color palette generator\n• Font pairing guide\n• Social media size cheatsheet\n• Commercial license",
  price: BigInt(2900),
  imageUrl: "/assets/generated/product-brand-kit.dim_800x450.jpg",
  published: true,
  viewCount: BigInt(1204),
  clickCount: BigInt(312),
  createdAt: BigInt(Date.now()),
  updatedAt: BigInt(Date.now()),
};

// ── CTA helpers per product type ──────────────────────────────────────────────

function getCtaLabel(productType: ProductType): string {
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

function getCtaIcon(productType: ProductType) {
  switch (productType.kind) {
    case "Course":
      return <BookOpen className="w-5 h-5" />;
    case "Booking":
      return <Calendar className="w-5 h-5" />;
    case "Subscription":
      return <RefreshCcw className="w-5 h-5" />;
    default:
      return <Download className="w-5 h-5" />;
  }
}

// ── Product-type-specific detail cards ───────────────────────────────────────

function ProductTypeDetails({ productType }: { productType: ProductType }) {
  switch (productType.kind) {
    case "Course":
      return (
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 bg-muted/50 rounded-xl p-3">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Total duration</p>
              <p className="text-sm font-semibold text-foreground">
                {productType.duration}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-muted/50 rounded-xl p-3">
            <Layers className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Modules</p>
              <p className="text-sm font-semibold text-foreground">
                {productType.moduleCount} lessons
              </p>
            </div>
          </div>
        </div>
      );
    case "Booking":
      return (
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 bg-muted/50 rounded-xl p-3">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Session length</p>
              <p className="text-sm font-semibold text-foreground">
                {productType.sessionDuration} min
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-muted/50 rounded-xl p-3">
            <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Scheduling</p>
              <p className="text-sm font-semibold text-foreground truncate">
                {productType.calendarServiceName}
              </p>
            </div>
          </div>
        </div>
      );
    case "Subscription":
      return (
        <div className="flex items-center gap-2.5 bg-muted/50 rounded-xl p-3 w-fit">
          <RefreshCcw className="w-4 h-4 text-primary flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Billing</p>
            <p className="text-sm font-semibold text-foreground capitalize">
              {productType.billingInterval}
            </p>
          </div>
        </div>
      );
    case "DigitalDownload":
      return (
        <div className="flex items-center gap-2.5 bg-muted/50 rounded-xl p-3 w-fit">
          <FileText className="w-4 h-4 text-primary flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Includes</p>
            <p className="text-sm font-semibold text-foreground">
              {productType.fileMetadata}
            </p>
          </div>
        </div>
      );
  }
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

function ProductSkeleton() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-32 md:pb-0">
      <Skeleton className="aspect-video w-full rounded-2xl" />
      <div className="bg-card rounded-2xl border border-border p-6 md:p-8 space-y-4">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-8 w-3/4 rounded" />
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-5/6 rounded" />
        <Skeleton className="h-4 w-4/6 rounded" />
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ProductDetail() {
  const { id } = useParams({ from: "/layout/product/$id" });
  const { data: product, isLoading, isError } = useProduct(id);
  const { mutate: recordClick } = useRecordProductClick();
  const { mutate: recordShare } = useRecordSocialShare();

  const displayProduct = product ?? sampleProduct;

  useEffect(() => {
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <ProductSkeleton />;

  if (isError || (!isLoading && product === null)) {
    return (
      <div className="max-w-2xl mx-auto text-center py-24">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-7 h-7 text-muted-foreground" />
        </div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-2">
          Product not found
        </h2>
        <p className="text-muted-foreground mb-6">
          This product may have been removed or the link is invalid.
        </p>
        <Link to="/">
          <Button variant="outline">Back to explore</Button>
        </Link>
      </div>
    );
  }

  const descLines = displayProduct.description.split("\n");
  const ctaLabel = getCtaLabel(displayProduct.productType);
  const ctaIcon = getCtaIcon(displayProduct.productType);

  function handleCtaClick() {
    recordClick(displayProduct.id);
  }

  function handleShare(platform: SocialPlatform) {
    recordShare({ productId: displayProduct.id as ProductId, platform });
  }

  return (
    <div className="max-w-2xl mx-auto pb-28 md:pb-8" data-ocid="product-detail">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to explore
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-card rounded-2xl border border-border overflow-hidden"
      >
        {/* Hero image */}
        <div className="aspect-video bg-muted overflow-hidden">
          {displayProduct.imageUrl ? (
            <img
              src={displayProduct.imageUrl}
              alt={displayProduct.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
            </div>
          )}
        </div>

        <div className="p-6 md:p-8">
          {/* Meta row */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <ProductTypeBadge productType={displayProduct.productType} />
            <Badge variant="secondary" className="gap-1 text-xs font-normal">
              <Eye className="w-3 h-3" />
              {Number(displayProduct.viewCount).toLocaleString()} views
            </Badge>
            <Badge variant="secondary" className="gap-1 text-xs font-normal">
              <Zap className="w-3 h-3" />
              {Number(displayProduct.clickCount).toLocaleString()} interested
            </Badge>
          </div>

          {/* Title */}
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground leading-snug mb-4">
            {displayProduct.title}
          </h1>

          {/* Type-specific details */}
          <div className="mb-5">
            <ProductTypeDetails productType={displayProduct.productType} />
          </div>

          {/* Description */}
          <div className="space-y-1.5 mb-6">
            {descLines.map((line, i) =>
              line ? (
                <p
                  // biome-ignore lint/suspicious/noArrayIndexKey: description lines have no stable ID
                  key={i}
                  className="text-muted-foreground leading-relaxed text-sm"
                >
                  {line}
                </p>
              ) : (
                // biome-ignore lint/suspicious/noArrayIndexKey: spacer lines have no stable ID
                <div key={i} className="h-2" />
              ),
            )}
          </div>

          {/* Social sharing */}
          <Separator className="mb-5" />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="card-elevated rounded-xl p-4 mb-6"
            data-ocid="product-share-section"
          >
            <div className="flex items-center gap-2 mb-3">
              <Share2 className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm font-semibold text-foreground">
                Share this product
              </span>
            </div>
            <SocialShareGroup
              url={typeof window !== "undefined" ? window.location.href : ""}
              title={`Check out "${displayProduct.title}" on ovel.io`}
              onShare={handleShare}
              showLabels
            />
          </motion.div>

          <Separator className="mb-6" />

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center justify-between gap-4">
            <div>
              <PriceDisplay priceCents={displayProduct.price} size="lg" />
              <p className="text-xs text-muted-foreground mt-0.5">
                {displayProduct.productType.kind === "Subscription"
                  ? `Billed ${(displayProduct.productType as { billingInterval: string }).billingInterval}`
                  : "One-time · Instant access"}
              </p>
            </div>
            <Link
              to="/checkout/$id"
              params={{ id: displayProduct.id }}
              onClick={handleCtaClick}
            >
              <Button
                size="lg"
                className="gap-2 font-bold text-base px-8 active:scale-95 transition-smooth"
                data-ocid="product-detail-cta-desktop"
              >
                {ctaIcon}
                {ctaLabel}
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Mobile sticky CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <PriceDisplay priceCents={displayProduct.price} size="lg" />
          <p className="text-xs text-muted-foreground truncate">
            {displayProduct.title}
          </p>
        </div>
        <Link
          to="/checkout/$id"
          params={{ id: displayProduct.id }}
          onClick={handleCtaClick}
          className="flex-shrink-0"
        >
          <Button
            size="lg"
            className="gap-2 font-bold px-6 active:scale-95 transition-smooth"
            data-ocid="product-detail-cta-mobile"
          >
            {ctaIcon}
            {ctaLabel}
          </Button>
        </Link>
      </div>
    </div>
  );
}
