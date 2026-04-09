import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrders } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types";
import { ClipboardList } from "lucide-react";
import { DashboardLayout } from "./DashboardLayout";

const statusConfig: Record<OrderStatus, { label: string; className: string }> =
  {
    pending: {
      label: "Pending",
      className: "bg-primary/10 text-primary border-primary/20",
    },
    completed: {
      label: "Completed",
      className: "bg-accent/10 text-accent border-accent/20",
    },
    failed: {
      label: "Failed",
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
    refunded: {
      label: "Refunded",
      className: "bg-muted text-muted-foreground border-border",
    },
  };

function formatDate(ts: bigint): string {
  const date = new Date(Number(ts) / 1_000_000);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function shortId(id: string): string {
  return `#${id.slice(0, 8).toUpperCase()}`;
}

export default function DashboardOrders() {
  const { data: orders = [], isLoading } = useOrders();

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-foreground">
          Orders
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          {orders.length} total order{orders.length !== 1 ? "s" : ""}
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div
          className="bg-card border border-dashed border-border rounded-xl p-16 text-center"
          data-ocid="orders-empty"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <ClipboardList className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">
            No orders yet
          </h3>
          <p className="text-sm text-muted-foreground">
            When someone buys your product, it'll show up here.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-card rounded-xl border border-border overflow-hidden">
            <div className="grid grid-cols-[auto_2fr_2fr_1fr_auto_auto] gap-4 px-4 py-2.5 border-b border-border bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <span>Order</span>
              <span>Buyer</span>
              <span>Product</span>
              <span className="text-right">Amount</span>
              <span>Status</span>
              <span>Date</span>
            </div>
            {orders.map((order) => {
              const status = statusConfig[order.status] ?? statusConfig.pending;
              return (
                <div
                  key={order.id}
                  className="grid grid-cols-[auto_2fr_2fr_1fr_auto_auto] gap-4 px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/20 transition-smooth items-center"
                  data-ocid="order-row"
                >
                  <span className="text-xs font-mono text-muted-foreground">
                    {shortId(order.id)}
                  </span>
                  <span className="text-sm text-foreground truncate min-w-0">
                    {order.buyerEmail}
                  </span>
                  <span className="text-sm text-muted-foreground truncate min-w-0">
                    {order.productId.slice(0, 16)}…
                  </span>
                  <span className="text-sm font-semibold text-foreground text-right">
                    ${(Number(order.amount) / 100).toFixed(2)}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs border whitespace-nowrap",
                      status.className,
                    )}
                  >
                    {status.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(order.createdAt)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {orders.map((order) => {
              const status = statusConfig[order.status] ?? statusConfig.pending;
              return (
                <Card
                  key={order.id}
                  className="border-border"
                  data-ocid="order-card"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <p className="text-xs font-mono text-muted-foreground">
                          {shortId(order.id)}
                        </p>
                        <p className="text-sm font-medium text-foreground mt-0.5 truncate max-w-[180px]">
                          {order.buyerEmail}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-semibold text-foreground text-base">
                          ${(Number(order.amount) / 100).toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground truncate max-w-[140px]">
                        Product: {order.productId.slice(0, 12)}…
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("text-xs border", status.className)}
                      >
                        {status.label}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
