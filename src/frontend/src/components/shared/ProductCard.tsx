import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { PriceDisplay } from "./PriceDisplay";
import { ProductTypeBadge } from "./ProductTypeBadge";

interface ProductCardProps {
  product: Product;
  className?: string;
  /** Show purchase CTA — false for dashboard/admin views */
  showCTA?: boolean;
}

export function ProductCard({
  product,
  className,
  showCTA = true,
}: ProductCardProps) {
  return (
    <Card
      className={cn(
        "group overflow-hidden border border-border hover:border-primary/30 hover:shadow-card transition-smooth cursor-pointer",
        className,
      )}
      data-ocid="product-card"
    >
      {/* Product Image */}
      <div className="relative aspect-[16/9] bg-muted overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/15">
            <ShoppingBag className="w-10 h-10 text-primary/30" />
          </div>
        )}

        {/* Badge overlay */}
        <div className="absolute top-3 left-3">
          <ProductTypeBadge productType={product.productType} />
        </div>
      </div>

      <CardContent className="p-4">
        {/* Title */}
        <h3 className="font-display font-semibold text-foreground line-clamp-2 leading-snug mb-1 group-hover:text-primary transition-smooth">
          {product.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3">
          <PriceDisplay priceCents={product.price} size="md" />

          {showCTA && (
            <Link to="/product/$id" params={{ id: product.id }}>
              <Button
                size="sm"
                className="gap-1.5 font-semibold active:scale-95 transition-smooth"
                data-ocid="product-card-cta"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Get it
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
