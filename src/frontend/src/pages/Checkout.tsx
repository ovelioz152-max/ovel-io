import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductTypeBadge } from "@/components/shared/ProductTypeBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCreateCheckoutSession, useProduct } from "@/hooks/use-backend";
import type { Product, ProductType } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  Lock,
  Minus,
  Plus,
  RefreshCcw,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ── Sample fallback ───────────────────────────────────────────────────────────

const sampleProduct: Product = {
  id: "1",
  creatorId: {} as never,
  productType: {
    kind: "DigitalDownload",
    fileMetadata: "PDF + Templates",
  } satisfies ProductType,
  title: "Complete Brand Identity Kit for Creators",
  description: "Everything you need to launch a professional brand.",
  price: BigInt(2900),
  imageUrl: "/assets/generated/product-brand-kit.dim_800x450.jpg",
  published: true,
  viewCount: BigInt(1204),
  clickCount: BigInt(312),
  createdAt: BigInt(0),
  updatedAt: BigInt(0),
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatPrice(priceCents: bigint, quantity = 1): string {
  const total = Number(priceCents) * quantity;
  if (total === 0) return "Free";
  return `$${(total / 100).toFixed(2)}`;
}

function getSuccessInstructions(productType: ProductType): {
  icon: React.ReactNode;
  heading: string;
  body: string;
} {
  switch (productType.kind) {
    case "DigitalDownload":
      return {
        icon: <Download className="w-8 h-8 text-primary" />,
        heading: "Your download is ready!",
        body: "Check your email for the secure download link. Files are available immediately — no account needed.",
      };
    case "Course":
      return {
        icon: <BookOpen className="w-8 h-8 text-primary" />,
        heading: "Welcome to the course!",
        body: "Your course access link has been sent to your email. You can start learning right away at your own pace.",
      };
    case "Booking":
      return {
        icon: <Calendar className="w-8 h-8 text-primary" />,
        heading: "Session booked!",
        body: "A calendar invite and confirmation have been sent to your email. Look out for the meeting link closer to your session.",
      };
    case "Subscription":
      return {
        icon: <RefreshCcw className="w-8 h-8 text-primary" />,
        heading: "You're subscribed!",
        body: "Your subscription is now active. You'll receive a confirmation email with full access details and billing summary.",
      };
  }
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

function CheckoutSkeleton() {
  return (
    <div className="max-w-lg mx-auto space-y-4">
      <Skeleton className="h-10 w-32 rounded" />
      <Skeleton className="h-36 w-full rounded-xl" />
      <Skeleton className="h-56 w-full rounded-xl" />
    </div>
  );
}

// ── Success state ─────────────────────────────────────────────────────────────

function CheckoutSuccess({
  product,
  email,
  orderId,
}: {
  product: Product;
  email: string;
  orderId?: string;
}) {
  const { icon, heading, body } = getSuccessInstructions(product.productType);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-lg mx-auto"
      data-ocid="checkout-success"
    >
      <div className="bg-card rounded-2xl border border-border p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
          {icon}
        </div>

        <div className="w-8 h-1 rounded-full bg-primary/40 mx-auto mb-5" />

        <h2 className="font-display font-bold text-2xl text-foreground mb-2">
          {heading}
        </h2>
        <p className="text-muted-foreground text-sm mb-1">
          Confirmation sent to{" "}
          <span className="font-semibold text-foreground">{email}</span>
        </p>
        <p className="text-muted-foreground text-sm mb-6">{body}</p>

        {orderId && (
          <div className="bg-muted/50 rounded-lg px-4 py-2.5 mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            Order ID: <span className="font-mono font-medium">{orderId}</span>
          </div>
        )}

        <Separator className="mb-6" />

        <div className="flex items-start gap-3 bg-muted/30 rounded-xl p-4 text-left mb-6">
          {product.imageUrl && (
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground line-clamp-1">
              {product.title}
            </p>
            <PriceDisplay priceCents={product.price} size="sm" />
          </div>
        </div>

        <Link to="/">
          <Button
            variant="outline"
            className="w-full"
            data-ocid="checkout-success-browse"
          >
            Browse more products
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function Checkout() {
  const { id } = useParams({ from: "/layout/checkout/$id" });

  // Read success params from URL directly to avoid TanStack Router search schema issues
  const urlSearch = typeof window !== "undefined" ? window.location.search : "";
  const urlParams = new URLSearchParams(urlSearch);
  const successParam = urlParams.get("success");
  const orderIdParam = urlParams.get("orderId") ?? undefined;
  const emailParam = urlParams.get("email") ?? "";

  const { data: product, isLoading } = useProduct(id);
  const { mutateAsync: createCheckoutSession, isPending } =
    useCreateCheckoutSession();

  const [email, setEmail] = useState(emailParam);
  const [quantity, setQuantity] = useState(1);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const displayProduct = product ?? sampleProduct;
  const isDigitalDownload =
    displayProduct.productType.kind === "DigitalDownload";
  const totalCents = BigInt(Number(displayProduct.price) * quantity);

  // ── Success page ────────────────────────────────────────────────────────────

  if (successParam === "true") {
    return (
      <CheckoutSuccess
        product={displayProduct}
        email={emailParam || email}
        orderId={orderIdParam}
      />
    );
  }

  if (isLoading) return <CheckoutSkeleton />;

  // ── Submit ──────────────────────────────────────────────────────────────────

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || isPending) return;
    setCheckoutError(null);

    try {
      const stripeUrl = await createCheckoutSession({
        productId: displayProduct.id,
        buyerEmail: email,
      });

      if (stripeUrl) {
        window.location.href = stripeUrl;
      } else {
        toast.success("Order placed! Check your email for access details.");
        window.location.href = `/checkout/${displayProduct.id}?success=true&email=${encodeURIComponent(email)}`;
      }
    } catch {
      setCheckoutError("Something went wrong. Please try again.");
      toast.error("Checkout failed. Please try again.");
    }
  }

  // ── Form ────────────────────────────────────────────────────────────────────

  return (
    <div className="max-w-lg mx-auto" data-ocid="checkout">
      <Link
        to="/product/$id"
        params={{ id: displayProduct.id }}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to product
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        {/* Order summary card */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="font-display font-semibold text-foreground mb-4">
            Order summary
          </h2>

          <div className="flex items-start gap-3">
            {displayProduct.imageUrl ? (
              <img
                src={displayProduct.imageUrl}
                alt={displayProduct.title}
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-6 h-6 text-muted-foreground" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <ProductTypeBadge
                productType={displayProduct.productType}
                className="mb-1.5"
              />
              <p className="font-medium text-foreground text-sm leading-snug line-clamp-2">
                {displayProduct.title}
              </p>
            </div>
          </div>

          {/* Quantity selector — DigitalDownload only */}
          {isDigitalDownload && (
            <>
              <Separator className="my-4" />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div
                  className="flex items-center gap-2"
                  data-ocid="checkout-quantity"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    data-ocid="checkout-quantity-minus"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </Button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    disabled={quantity >= 10}
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    data-ocid="checkout-quantity-plus"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </>
          )}

          <Separator className="my-4" />

          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-muted-foreground">Total</span>
              {isDigitalDownload && quantity > 1 && (
                <p className="text-xs text-muted-foreground">
                  {quantity} × {formatPrice(displayProduct.price)}
                </p>
              )}
            </div>
            <PriceDisplay priceCents={totalCents} size="lg" />
          </div>
        </div>

        {/* Checkout form */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="font-display font-semibold text-foreground mb-4">
            Your details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
                data-ocid="checkout-email"
              />
              <p className="text-xs text-muted-foreground">
                We'll send your purchase receipt and access link here.
              </p>
            </div>

            {checkoutError && (
              <div
                className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-sm text-destructive"
                data-ocid="checkout-error"
              >
                {checkoutError}
              </div>
            )}

            <div className="bg-muted/50 rounded-lg p-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="w-3.5 h-3.5 flex-shrink-0" />
              Secure checkout powered by Stripe. Your payment info is never
              stored.
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isPending || !email}
              className="w-full gap-2 font-bold text-base active:scale-95 transition-smooth"
              data-ocid="checkout-submit"
            >
              <CreditCard className="w-5 h-5" />
              {isPending
                ? "Redirecting to payment…"
                : `Pay ${formatPrice(displayProduct.price, quantity)}`}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
