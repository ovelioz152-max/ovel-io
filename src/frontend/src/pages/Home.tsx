import { CreatorAvatar } from "@/components/shared/Avatar";
import { ProductCard } from "@/components/shared/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import type { Product, ProductType } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  DollarSign,
  Globe,
  ShoppingBag,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

// ── Sample Data ───────────────────────────────────────────────────────────────

const sampleProducts: Product[] = [
  {
    id: "1",
    creatorId: {} as never,
    productType: {
      kind: "DigitalDownload",
      fileMetadata: "PDF + Templates",
    } satisfies ProductType,
    title: "Complete Brand Identity Kit for Creators",
    description:
      "Everything you need to launch a professional brand — logo templates, color palettes, social media kits, and detailed guidelines.",
    price: BigInt(2900),
    imageUrl: "/assets/generated/product-brand-kit.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(1204),
    clickCount: BigInt(312),
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
  },
  {
    id: "2",
    creatorId: {} as never,
    productType: {
      kind: "Course",
      duration: "6h 30m",
      moduleCount: 12,
    } satisfies ProductType,
    title: "Notion Masterclass: Build Your Second Brain",
    description:
      "A step-by-step course teaching you to use Notion as a full productivity OS — templates, workflows, and integrations included.",
    price: BigInt(4900),
    imageUrl: "/assets/generated/product-notion-course.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(2891),
    clickCount: BigInt(743),
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
  },
  {
    id: "3",
    creatorId: {} as never,
    productType: {
      kind: "Booking",
      sessionDuration: 60,
      calendarServiceName: "Calendly",
    } satisfies ProductType,
    title: "1:1 Creator Coaching Session",
    description:
      "60-minute strategy call to help you grow your audience, monetize your skills, and build sustainable creative income.",
    price: BigInt(14900),
    imageUrl: "/assets/generated/product-coaching.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(567),
    clickCount: BigInt(189),
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
  },
  {
    id: "4",
    creatorId: {} as never,
    productType: {
      kind: "Subscription",
      billingInterval: "monthly",
      stripeProductId: "prod_123",
    } satisfies ProductType,
    title: "The Creator's Weekly — Premium Newsletter",
    description:
      "Weekly deep-dives on monetization strategies, platform trends, and tools used by top creators. 3,400+ subscribers.",
    price: BigInt(999),
    imageUrl: "/assets/generated/product-newsletter.dim_800x450.jpg",
    published: true,
    viewCount: BigInt(4120),
    clickCount: BigInt(1205),
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
  },
];

const featuredCreators = [
  {
    name: "Maya Chen",
    role: "Notion Expert & Educator",
    slug: "maya-chen",
    earnings: "$18,400",
  },
  {
    name: "Jake Rivera",
    role: "Branding Designer",
    slug: "jake-rivera",
    earnings: "$31,200",
  },
  {
    name: "Priya Nair",
    role: "Productivity Coach",
    slug: "priya-nair",
    earnings: "$9,800",
  },
];

const statsData = [
  { icon: Users, label: "Active Creators", value: "12,400+" },
  { icon: DollarSign, label: "Creator Earnings", value: "$4.2M+" },
  { icon: ShoppingBag, label: "Products Sold", value: "89,000+" },
  { icon: Globe, label: "Countries", value: "94" },
];

const featureItems = [
  {
    icon: Zap,
    title: "Launch in minutes",
    desc: "Set up your storefront, add products, and start selling — no code required.",
  },
  {
    icon: TrendingUp,
    title: "Built-in analytics",
    desc: "Track views, clicks, and revenue. See what's working and double down.",
  },
  {
    icon: Star,
    title: "All product types",
    desc: "Sell digital downloads, courses, coaching sessions, or subscriptions from one place.",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function Home() {
  const { isAuthenticated, login, isLoading } = useAuth();

  return (
    <div className="-mx-4 -my-8">
      {/* Hero */}
      <section className="relative bg-card border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 py-20 md:py-28 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="mb-5 border-primary/30 text-primary bg-primary/5 gap-1.5 px-3 py-1"
            >
              <Star className="w-3 h-3 fill-primary" />
              The creator storefront built different
            </Badge>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground leading-tight tracking-tight mb-5">
              Your knowledge.
              <br />
              <span className="text-primary">Your income.</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
              Create a stunning storefront and sell digital products, courses,
              coaching, and subscriptions — all from one link.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {isAuthenticated ? (
                <Link to="/dashboard">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto gap-2 font-semibold text-base px-8 active:scale-95 transition-smooth"
                    data-ocid="hero-cta"
                  >
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <Button
                  size="lg"
                  onClick={login}
                  disabled={isLoading}
                  className="w-full sm:w-auto gap-2 font-semibold text-base px-8 active:scale-95 transition-smooth"
                  data-ocid="hero-cta"
                >
                  Start selling for free
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
              <Link to="/creator/$slug" params={{ slug: "maya-chen" }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto font-semibold text-base px-8"
                >
                  See a demo store
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/40 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {statsData.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="font-display font-bold text-2xl text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-background border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                Trending products
              </h2>
              <p className="text-muted-foreground mt-1">
                Handpicked from top creators this week
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sampleProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3">
              Everything you need to sell
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              ovel.io gives creators the tools to monetize their expertise
              without the complexity.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featureItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="bg-card rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-card transition-smooth"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="bg-background border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3">
              Top creators on ovel.io
            </h2>
            <p className="text-muted-foreground">
              Real people, real businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredCreators.map((creator, i) => (
              <motion.div
                key={creator.slug}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  to="/creator/$slug"
                  params={{ slug: creator.slug }}
                  className="block bg-card rounded-xl border border-border p-5 hover:border-primary/30 hover:shadow-card transition-smooth group"
                  data-ocid="creator-card"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <CreatorAvatar name={creator.name} size="lg" />
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-foreground truncate group-hover:text-primary transition-smooth">
                        {creator.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {creator.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Total earned
                    </span>
                    <span className="font-display font-bold text-foreground text-sm">
                      {creator.earnings}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-4">
              Ready to monetize your expertise?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Join 12,400+ creators already selling on ovel.io. It's free to get
              started.
            </p>
            {!isAuthenticated && (
              <Button
                size="lg"
                onClick={login}
                disabled={isLoading}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold text-base px-10 active:scale-95 transition-smooth gap-2"
                data-ocid="banner-cta"
              >
                Create your free store
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
