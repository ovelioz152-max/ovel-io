import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAnalytics,
  useExtendedAnalyticsSummary,
  useProducts,
  useReferralStats,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { TimeRange } from "@/types";
import {
  BarChart2,
  DollarSign,
  Eye,
  Facebook,
  Link2,
  Linkedin,
  MousePointerClick,
  Share2,
  TrendingUp,
  Twitter,
} from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "./DashboardLayout";

const ranges: { label: string; value: TimeRange }[] = [
  { label: "7 days", value: "days7" },
  { label: "30 days", value: "days30" },
  { label: "All time", value: "all" },
];

// ── Horizontal Bar ────────────────────────────────────────────────────────────

function HorizontalBar({
  label,
  value,
  max,
  formattedValue,
  delay,
}: {
  label: string;
  value: number;
  max: number;
  formattedValue: string;
  delay: number;
}) {
  const pct = max > 0 ? Math.max(3, (value / max) * 100) : 0;
  return (
    <div className="space-y-1" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground font-medium truncate max-w-[60%]">
          {label}
        </span>
        <span className="text-muted-foreground ml-2 flex-shrink-0">
          {formattedValue}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ── Social Platform Icon ──────────────────────────────────────────────────────

const PLATFORM_ICONS: Record<string, React.ElementType> = {
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
  copy: Link2,
};

const PLATFORM_COLORS: Record<string, string> = {
  twitter: "bg-primary/8 text-primary border-primary/20",
  facebook: "bg-accent/10 text-accent-foreground border-accent/20",
  linkedin: "bg-secondary text-secondary-foreground border-border",
  copy: "bg-muted text-muted-foreground border-border",
};

const PLATFORM_LABELS: Record<string, string> = {
  twitter: "Twitter / X",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  copy: "Copy Link",
};

// ── Analytics Page ────────────────────────────────────────────────────────────

export default function DashboardAnalytics() {
  const [range, setRange] = useState<TimeRange>("days30");
  const { data: analytics, isLoading } = useAnalytics(range);
  const { data: products = [] } = useProducts();
  const { data: extended, isLoading: extLoading } =
    useExtendedAnalyticsSummary();
  const { data: referralStats, isLoading: referralLoading } =
    useReferralStats();

  // Build product name map
  const productNameMap: Record<string, string> = {};
  for (const p of products) {
    productNameMap[p.id] = p.title;
  }

  const stats = [
    {
      label: "Total Revenue",
      value: analytics
        ? `$${(Number(analytics.totalRevenue) / 100).toFixed(2)}`
        : "$0.00",
      icon: DollarSign,
    },
    {
      label: "Total Views",
      value: analytics ? Number(analytics.totalViews).toLocaleString() : "0",
      icon: Eye,
    },
    {
      label: "Total Clicks",
      value: analytics ? Number(analytics.totalClicks).toLocaleString() : "0",
      icon: MousePointerClick,
    },
    {
      label: "Conversion Rate",
      value:
        analytics && Number(analytics.totalViews) > 0
          ? `${((Number(analytics.totalClicks) / Number(analytics.totalViews)) * 100).toFixed(1)}%`
          : "0%",
      icon: TrendingUp,
    },
  ];

  // Sorted by revenue descending
  const sortedByRevenue = analytics
    ? [...analytics.byProduct].sort(
        (a, b) => Number(b.revenue) - Number(a.revenue),
      )
    : [];

  // Top 5 by views for bar chart
  const top5ByViews = analytics
    ? [...analytics.byProduct]
        .sort((a, b) => Number(b.views) - Number(a.views))
        .slice(0, 5)
    : [];

  const maxViews = top5ByViews.length > 0 ? Number(top5ByViews[0].views) : 1;

  // Social shares data — aggregate by platform across all products
  const socialShareMap: Record<string, number> = {};
  for (const share of extended?.sharesByPlatform ?? []) {
    const key = share.platform.toLowerCase();
    socialShareMap[key] = (socialShareMap[key] ?? 0) + Number(share.count);
  }
  const socialShareEntries = Object.entries(socialShareMap).sort(
    ([, a], [, b]) => b - a,
  );
  const maxShares =
    socialShareEntries.length > 0 ? socialShareEntries[0][1] : 1;
  const totalShares = socialShareEntries.reduce(
    (sum, [, count]) => sum + count,
    0,
  );

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Analytics
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Track your store performance
          </p>
        </div>

        {/* Range picker */}
        <div
          className="flex items-center bg-card border border-border rounded-lg p-1 gap-0.5 self-start sm:self-auto"
          data-ocid="analytics-range"
        >
          {ranges.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => setRange(r.value)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-smooth",
                range === r.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
              data-ocid={`analytics-range-${r.value}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-border">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                </div>
                {isLoading ? (
                  <Skeleton className="h-8 w-20 rounded" />
                ) : (
                  <p className="font-display font-bold text-2xl text-foreground">
                    {stat.value}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* No data empty state */}
      {!isLoading && (!analytics || analytics.byProduct.length === 0) && (
        <Card className="border-border mb-8">
          <CardContent className="p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <BarChart2 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-1">
              No data yet
            </h3>
            <p className="text-sm text-muted-foreground">
              Analytics will appear once your products get views and sales.
            </p>
          </CardContent>
        </Card>
      )}

      {analytics && analytics.byProduct.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top products bar chart */}
          <Card className="border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-5">
                <Eye className="w-4 h-4 text-primary" />
                <h3 className="font-display font-semibold text-foreground">
                  Top products by views
                </h3>
              </div>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-8 w-full rounded" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {top5ByViews.map((item, idx) => (
                    <HorizontalBar
                      key={item.productId}
                      label={
                        productNameMap[item.productId] ??
                        item.productId.slice(0, 16)
                      }
                      value={Number(item.views)}
                      max={maxViews}
                      formattedValue={Number(item.views).toLocaleString()}
                      delay={idx * 80}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Product breakdown table */}
          <Card className="border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-5">
                <DollarSign className="w-4 h-4 text-primary" />
                <h3 className="font-display font-semibold text-foreground">
                  Revenue by product
                </h3>
              </div>
              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-10 w-full rounded" />
                  ))}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-2 pb-2 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    <span>Product</span>
                    <span className="text-right">Views</span>
                    <span className="text-right">Clicks</span>
                    <span className="text-right">Revenue</span>
                  </div>
                  <div className="space-y-0">
                    {sortedByRevenue.map((item) => (
                      <div
                        key={item.productId}
                        className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-2 py-2.5 border-b border-border last:border-0 items-center"
                        data-ocid="analytics-row"
                      >
                        <span className="text-sm text-foreground font-medium truncate min-w-0">
                          {productNameMap[item.productId] ??
                            item.productId.slice(0, 12)}
                        </span>
                        <span className="text-sm text-muted-foreground text-right">
                          {Number(item.views).toLocaleString()}
                        </span>
                        <span className="text-sm text-muted-foreground text-right">
                          {Number(item.clicks).toLocaleString()}
                        </span>
                        <span className="text-sm font-semibold text-foreground text-right">
                          ${(Number(item.revenue) / 100).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* ── Referrals & Social Sharing ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Referral Stats */}
        <Card className="border-border" data-ocid="analytics-referrals">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Link2 className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground">
                Referral Performance
              </h3>
            </div>

            {referralLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-16 w-full rounded-xl" />
                <Skeleton className="h-16 w-full rounded-xl" />
              </div>
            ) : referralStats ? (
              <>
                {/* Summary stat row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-muted/40 rounded-xl p-3 text-center border border-border">
                    <p className="font-display font-bold text-xl text-foreground">
                      {Number(referralStats.totalClicks ?? 0).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Clicks
                    </p>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-3 text-center border border-border">
                    <p className="font-display font-bold text-xl text-foreground">
                      {Number(
                        referralStats.totalConversions ?? 0,
                      ).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Conversions
                    </p>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-3 text-center border border-border">
                    <p className="font-display font-bold text-xl text-foreground">
                      {Number(referralStats.totalClicks ?? 0) > 0
                        ? `${((Number(referralStats.totalConversions ?? 0) / Number(referralStats.totalClicks)) * 100).toFixed(1)}%`
                        : "—"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Conv. Rate
                    </p>
                  </div>
                </div>

                {/* Per-link breakdown */}
                {referralStats.byLink.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      By Link
                    </p>
                    <div className="space-y-2">
                      {referralStats.byLink.map((link) => (
                        <div
                          key={link.linkId}
                          className="flex items-center justify-between py-2 border-b border-border last:border-0"
                          data-ocid="referral-link-row"
                        >
                          <span className="text-xs font-mono text-foreground truncate max-w-[40%]">
                            /r/{link.code}
                          </span>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>
                              {Number(link.clicks).toLocaleString()} clicks
                            </span>
                            <span>
                              {Number(link.conversions).toLocaleString()} conv.
                            </span>
                            <span className="font-semibold text-foreground">
                              ${(Number(link.revenue) / 100).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Link2 className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  No referral data yet. Generate a referral link from your
                  dashboard to start tracking.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Social Shares */}
        <Card className="border-border" data-ocid="analytics-social-shares">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Share2 className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground">
                  Social Shares
                </h3>
              </div>
              {totalShares > 0 && (
                <span className="text-xs font-semibold text-muted-foreground bg-muted/60 rounded-full px-2.5 py-1">
                  {totalShares.toLocaleString()} total
                </span>
              )}
            </div>

            {extLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-10 w-full rounded" />
                ))}
              </div>
            ) : socialShareEntries.length > 0 ? (
              <div className="space-y-4">
                {socialShareEntries.map(([platform, count]) => {
                  const IconComp = PLATFORM_ICONS[platform] ?? Share2;
                  const colorClass =
                    PLATFORM_COLORS[platform] ?? PLATFORM_COLORS.copy;
                  const label =
                    PLATFORM_LABELS[platform] ??
                    platform.charAt(0).toUpperCase() + platform.slice(1);
                  const pct =
                    maxShares > 0 ? Math.max(3, (count / maxShares) * 100) : 0;
                  return (
                    <div key={platform} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "w-6 h-6 rounded-md flex items-center justify-center border",
                              colorClass,
                            )}
                          >
                            <IconComp className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-sm text-foreground font-medium">
                            {label}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground font-medium">
                          {count.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Share2 className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  No shares tracked yet. Social share data will appear once
                  visitors share your products.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
