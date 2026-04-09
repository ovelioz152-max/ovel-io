import type { Principal } from "@icp-sdk/core/principal";

// ── Product Types ────────────────────────────────────────────────────────────

export type ProductTypeName =
  | "DigitalDownload"
  | "Course"
  | "Booking"
  | "Subscription";

export interface DigitalDownloadMeta {
  kind: "DigitalDownload";
  fileMetadata: string;
}

export interface CourseMeta {
  kind: "Course";
  duration: string;
  moduleCount: number;
}

export interface BookingMeta {
  kind: "Booking";
  sessionDuration: number;
  calendarServiceName: string;
}

export interface SubscriptionMeta {
  kind: "Subscription";
  billingInterval: string;
  stripeProductId: string;
}

export type ProductType =
  | DigitalDownloadMeta
  | CourseMeta
  | BookingMeta
  | SubscriptionMeta;

export interface Product {
  id: string;
  creatorId: Principal;
  productType: ProductType;
  title: string;
  description: string;
  price: bigint; // in cents
  imageUrl: string;
  published: boolean;
  viewCount: bigint;
  clickCount: bigint;
  createdAt: bigint;
  updatedAt: bigint;
}

// ── Creator Types ────────────────────────────────────────────────────────────

export interface SocialLinks {
  twitter?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  website?: string;
  linkedin?: string;
}

export interface CreatorProfile {
  principal: Principal;
  displayName: string;
  bio: string;
  avatarUrl: string;
  logoUrl?: string;
  socialLinks: SocialLinks;
  primaryColor: string;
  accentColor: string;
  fontPairing: string;
  slug: string;
  createdAt: bigint;
  updatedAt: bigint;
}

// ── Order Types ──────────────────────────────────────────────────────────────

export type OrderStatus = "pending" | "completed" | "failed" | "refunded";

export interface Order {
  id: string;
  productId: string;
  creatorId: Principal;
  buyerEmail: string;
  amount: bigint;
  currency: string;
  status: OrderStatus;
  stripePaymentIntentId: string;
  createdAt: bigint;
}

// ── Analytics Types ──────────────────────────────────────────────────────────

export interface ProductAnalytics {
  productId: string;
  views: bigint;
  clicks: bigint;
  revenue: bigint;
}

export interface AnalyticsSummary {
  totalViews: bigint;
  totalClicks: bigint;
  totalRevenue: bigint;
  byProduct: ProductAnalytics[];
}

export type TimeRange = "days7" | "days30" | "all";

// ── Collection Types ─────────────────────────────────────────────────────────

export type CollectionId = number;
export type CreatorId = string;
export type ProductId = string;

export interface Collection {
  id: CollectionId;
  creatorId: CreatorId;
  name: string;
  description: string;
  productIds: ProductId[];
  featuredImage?: string;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: bigint;
  updatedAt: bigint;
}

export interface CollectionInput {
  name: string;
  description: string;
  productIds: ProductId[];
  featuredImage?: string;
  isFeatured: boolean;
  sortOrder: number;
}

// ── Referral Types ───────────────────────────────────────────────────────────

export interface ReferralLink {
  id: string;
  creatorId: CreatorId;
  code: string;
  url: string;
  createdAt: bigint;
}

export interface ReferralStats {
  totalClicks: bigint;
  totalConversions: bigint;
  totalRevenue: bigint;
  byLink: Array<{
    linkId: string;
    code: string;
    clicks: bigint;
    conversions: bigint;
    revenue: bigint;
  }>;
}

// ── Social Share Types ───────────────────────────────────────────────────────

export interface SocialShareCount {
  productId: ProductId;
  platform: string;
  count: bigint;
}

// ── Extended Analytics ───────────────────────────────────────────────────────

export interface ExtendedAnalyticsSummary {
  totalViews: bigint;
  totalClicks: bigint;
  totalRevenue: bigint;
  totalShares: bigint;
  totalReferralClicks: bigint;
  totalReferralConversions: bigint;
  byProduct: ProductAnalytics[];
  sharesByPlatform: SocialShareCount[];
}

// ── UI Helper Types ──────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export type LoadingState = "idle" | "loading" | "success" | "error";

export type SocialPlatform = "twitter" | "facebook" | "linkedin" | "copy";
