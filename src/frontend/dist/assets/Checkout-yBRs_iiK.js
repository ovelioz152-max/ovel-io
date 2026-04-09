import { c as createLucideIcon, b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, S as Skeleton } from "./index-Du2f8b4d.js";
import { P as ProductTypeBadge, a as PriceDisplay, C as Calendar, B as BookOpen, D as Download } from "./ProductTypeBadge-x1xJ7yW8.js";
import { I as Input } from "./input-BydkMZnb.js";
import { P as Plus, L as Label, u as ue } from "./index-C4LGUQvf.js";
import { S as Separator, R as RefreshCcw } from "./separator-ENm29ETb.js";
import { d as useProduct, g as useCreateCheckoutSession } from "./use-backend-BQCpm5y3.js";
import { A as ArrowLeft } from "./arrow-left-DHlZMCFj.js";
import { m as motion } from "./proxy-BZDn5fWX.js";
import { S as ShoppingBag } from "./index-BNk4Kqm9.js";
import "./badge-Dm039Ais.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
const sampleProduct = {
  id: "1",
  creatorId: {},
  productType: {
    kind: "DigitalDownload",
    fileMetadata: "PDF + Templates"
  },
  title: "Complete Brand Identity Kit for Creators",
  description: "Everything you need to launch a professional brand.",
  price: BigInt(2900),
  imageUrl: "/assets/generated/product-brand-kit.dim_800x450.jpg",
  published: true,
  viewCount: BigInt(1204),
  clickCount: BigInt(312),
  createdAt: BigInt(0),
  updatedAt: BigInt(0)
};
function formatPrice(priceCents, quantity = 1) {
  const total = Number(priceCents) * quantity;
  if (total === 0) return "Free";
  return `$${(total / 100).toFixed(2)}`;
}
function getSuccessInstructions(productType) {
  switch (productType.kind) {
    case "DigitalDownload":
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-8 h-8 text-primary" }),
        heading: "Your download is ready!",
        body: "Check your email for the secure download link. Files are available immediately — no account needed."
      };
    case "Course":
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-primary" }),
        heading: "Welcome to the course!",
        body: "Your course access link has been sent to your email. You can start learning right away at your own pace."
      };
    case "Booking":
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-8 h-8 text-primary" }),
        heading: "Session booked!",
        body: "A calendar invite and confirmation have been sent to your email. Look out for the meeting link closer to your session."
      };
    case "Subscription":
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "w-8 h-8 text-primary" }),
        heading: "You're subscribed!",
        body: "Your subscription is now active. You'll receive a confirmation email with full access details and billing summary."
      };
  }
}
function CheckoutSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-32 rounded" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 w-full rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 w-full rounded-xl" })
  ] });
}
function CheckoutSuccess({
  product,
  email,
  orderId
}) {
  const { icon, heading, body } = getSuccessInstructions(product.productType);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4 },
      className: "max-w-lg mx-auto",
      "data-ocid": "checkout-success",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-1 rounded-full bg-primary/40 mx-auto mb-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: heading }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mb-1", children: [
          "Confirmation sent to",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: email })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: body }),
        orderId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg px-4 py-2.5 mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-primary" }),
          "Order ID: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium", children: orderId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-muted/30 rounded-xl p-4 text-left mb-6", children: [
          product.imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.imageUrl,
              alt: product.title,
              className: "w-12 h-12 rounded-lg object-cover flex-shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground line-clamp-1", children: product.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { priceCents: product.price, size: "sm" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            className: "w-full",
            "data-ocid": "checkout-success-browse",
            children: "Browse more products"
          }
        ) })
      ] })
    }
  );
}
function Checkout() {
  const { id } = useParams({ from: "/layout/checkout/$id" });
  const urlSearch = typeof window !== "undefined" ? window.location.search : "";
  const urlParams = new URLSearchParams(urlSearch);
  const successParam = urlParams.get("success");
  const orderIdParam = urlParams.get("orderId") ?? void 0;
  const emailParam = urlParams.get("email") ?? "";
  const { data: product, isLoading } = useProduct(id);
  const { mutateAsync: createCheckoutSession, isPending } = useCreateCheckoutSession();
  const [email, setEmail] = reactExports.useState(emailParam);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [checkoutError, setCheckoutError] = reactExports.useState(null);
  const displayProduct = product ?? sampleProduct;
  const isDigitalDownload = displayProduct.productType.kind === "DigitalDownload";
  const totalCents = BigInt(Number(displayProduct.price) * quantity);
  if (successParam === "true") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckoutSuccess,
      {
        product: displayProduct,
        email: emailParam || email,
        orderId: orderIdParam
      }
    );
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckoutSkeleton, {});
  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || isPending) return;
    setCheckoutError(null);
    try {
      const stripeUrl = await createCheckoutSession({
        productId: displayProduct.id,
        buyerEmail: email
      });
      if (stripeUrl) {
        window.location.href = stripeUrl;
      } else {
        ue.success("Order placed! Check your email for access details.");
        window.location.href = `/checkout/${displayProduct.id}?success=true&email=${encodeURIComponent(email)}`;
      }
    } catch {
      setCheckoutError("Something went wrong. Please try again.");
      ue.error("Checkout failed. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto", "data-ocid": "checkout", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/product/$id",
        params: { id: displayProduct.id },
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back to product"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-4", children: "Order summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              displayProduct.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: displayProduct.imageUrl,
                  alt: displayProduct.title,
                  className: "w-16 h-16 rounded-lg object-cover flex-shrink-0"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-6 h-6 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ProductTypeBadge,
                  {
                    productType: displayProduct.productType,
                    className: "mb-1.5"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm leading-snug line-clamp-2", children: displayProduct.title })
              ] })
            ] }),
            isDigitalDownload && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Quantity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2",
                    "data-ocid": "checkout-quantity",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          size: "icon",
                          className: "h-8 w-8",
                          disabled: quantity <= 1,
                          onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                          "data-ocid": "checkout-quantity-minus",
                          "aria-label": "Decrease quantity",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center text-sm font-semibold tabular-nums", children: quantity }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          size: "icon",
                          className: "h-8 w-8",
                          disabled: quantity >= 10,
                          onClick: () => setQuantity((q) => Math.min(10, q + 1)),
                          "data-ocid": "checkout-quantity-plus",
                          "aria-label": "Increase quantity",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                        }
                      )
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Total" }),
                isDigitalDownload && quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  quantity,
                  " × ",
                  formatPrice(displayProduct.price)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { priceCents: totalCents, size: "lg" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-4", children: "Your details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", className: "text-sm font-medium", children: "Email address" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "email",
                    type: "email",
                    placeholder: "you@example.com",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true,
                    className: "h-11",
                    "data-ocid": "checkout-email"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "We'll send your purchase receipt and access link here." })
              ] }),
              checkoutError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-sm text-destructive",
                  "data-ocid": "checkout-error",
                  children: checkoutError
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-3 flex items-center gap-2 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 flex-shrink-0" }),
                "Secure checkout powered by Stripe. Your payment info is never stored."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  size: "lg",
                  disabled: isPending || !email,
                  className: "w-full gap-2 font-bold text-base active:scale-95 transition-smooth",
                  "data-ocid": "checkout-submit",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5" }),
                    isPending ? "Redirecting to payment…" : `Pay ${formatPrice(displayProduct.price, quantity)}`
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  Checkout as default
};
