import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnalytics, useProducts } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { TimeRange } from "@/types";
import {
  BarChart2,
  DollarSign,
  Eye,
  MousePointerClick,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "./DashboardLayout";

const ranges: { label: string; value: TimeRange }[] = [
  { label: "7 days", value: "days7" },
  { label: "30 days", value: "days30" },
  { label: "All time", value: "all" },
];

// Horizontal bar component for top products chart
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

export default function DashboardAnalytics() {
  const [range, setRange] = useState<TimeRange>("days30");
  const { data: analytics, isLoading } = useAnalytics(range);
  const { data: products = [] } = useProducts();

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
        <Card className="border-border">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
    </DashboardLayout>
  );
}
