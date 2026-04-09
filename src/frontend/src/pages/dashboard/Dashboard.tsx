import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import {
  useAnalytics,
  useCreatorProfile,
  useGenerateReferralLink,
  useOrders,
  useProducts,
  useReferralStats,
  useUpdateCreatorProfile,
} from "@/hooks/use-backend";
import { useFileUpload } from "@/hooks/use-file-upload";
import type { CreatorProfile } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Copy,
  DollarSign,
  ExternalLink,
  Eye,
  Link2,
  Loader2,
  Plus,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Upload,
  User,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { DashboardLayout } from "./DashboardLayout";

// ── Profile Edit Modal ────────────────────────────────────────────────────────

interface ProfileFormState {
  displayName: string;
  bio: string;
  avatarUrl: string;
  logoUrl: string;
  slug: string;
  primaryColor: string;
  accentColor: string;
  fontPairing: string;
  twitter: string;
  instagram: string;
  youtube: string;
  tiktok: string;
  website: string;
}

function ProfileEditModal({
  open,
  onClose,
  existing,
}: {
  open: boolean;
  onClose: () => void;
  existing?: CreatorProfile | null;
}) {
  const { mutate: updateProfile, isPending } = useUpdateCreatorProfile();
  const { uploadFile, state: uploadState } = useFileUpload();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ProfileFormState>({
    displayName: existing?.displayName ?? "",
    bio: existing?.bio ?? "",
    avatarUrl: existing?.avatarUrl ?? "/assets/logo.jpg",
    logoUrl: existing?.logoUrl ?? "",
    slug: existing?.slug ?? "",
    primaryColor: existing?.primaryColor ?? "#f59e0b",
    accentColor: existing?.accentColor ?? "#10b981",
    fontPairing: existing?.fontPairing ?? "modern",
    twitter: existing?.socialLinks?.twitter ?? "",
    instagram: existing?.socialLinks?.instagram ?? "",
    youtube: existing?.socialLinks?.youtube ?? "",
    tiktok: existing?.socialLinks?.tiktok ?? "",
    website: existing?.socialLinks?.website ?? "",
  });

  const set =
    (key: keyof ProfileFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blob = await uploadFile(file);
    if (blob) {
      const url = blob.getDirectURL();
      setForm((prev) => ({ ...prev, avatarUrl: url }));
    }
  };

  const handleSave = () => {
    if (!form.displayName.trim()) {
      toast.error("Display name is required");
      return;
    }
    if (!form.slug.trim()) {
      toast.error("Store URL slug is required");
      return;
    }
    updateProfile(
      {
        displayName: form.displayName,
        bio: form.bio,
        avatarUrl: form.avatarUrl,
        logoUrl: form.logoUrl || undefined,
        slug: form.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        primaryColor: form.primaryColor,
        accentColor: form.accentColor,
        fontPairing: form.fontPairing,
        socialLinks: {
          twitter: form.twitter || undefined,
          instagram: form.instagram || undefined,
          youtube: form.youtube || undefined,
          tiktok: form.tiktok || undefined,
          website: form.website || undefined,
        },
      },
      {
        onSuccess: () => {
          toast.success("Profile saved!");
          onClose();
        },
        onError: () => toast.error("Failed to save profile"),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {existing ? "Edit profile" : "Set up your store"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar
              className="w-16 h-16 cursor-pointer"
              onClick={() => fileRef.current?.click()}
            >
              <AvatarImage src={form.avatarUrl} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                {form.displayName ? (
                  form.displayName[0].toUpperCase()
                ) : (
                  <User className="w-6 h-6" />
                )}
              </AvatarFallback>
            </Avatar>
            <div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs"
                onClick={() => fileRef.current?.click()}
                disabled={uploadState.isUploading}
              >
                {uploadState.isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                {uploadState.isUploading
                  ? `${uploadState.progress}%`
                  : "Upload photo"}
              </Button>
              <p className="text-xs text-muted-foreground mt-1">
                JPG, PNG, WebP up to 5MB
              </p>
            </div>
          </div>

          {/* Brand Logo URL */}
          <div className="space-y-1.5">
            <Label htmlFor="logoUrl">Brand logo URL</Label>
            <Input
              id="logoUrl"
              type="url"
              value={form.logoUrl}
              onChange={set("logoUrl")}
              placeholder="https://… or /assets/logo-brand.jpg"
              data-ocid="profile-logo-url"
            />
            {form.logoUrl && (
              <div className="flex items-center gap-3 mt-2 p-3 bg-muted/40 rounded-lg border border-border">
                <img
                  src={form.logoUrl}
                  alt="Logo preview"
                  className="max-h-[48px] max-w-[140px] w-auto h-auto object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
                <p className="text-xs text-muted-foreground">Logo preview</p>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Displayed above your avatar on your public storefront.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="displayName">Display name *</Label>
              <Input
                id="displayName"
                value={form.displayName}
                onChange={set("displayName")}
                placeholder="Jane Doe"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={form.bio}
                onChange={set("bio")}
                placeholder="Tell your audience who you are..."
                rows={3}
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="slug">Store URL slug *</Label>
              <div className="flex items-center border border-input rounded-lg overflow-hidden">
                <span className="px-3 py-2 bg-muted text-muted-foreground text-sm border-r border-input whitespace-nowrap">
                  ovel.io/
                </span>
                <Input
                  id="slug"
                  value={form.slug}
                  onChange={set("slug")}
                  placeholder="your-name"
                  className="border-0 rounded-none focus-visible:ring-0"
                />
              </div>
            </div>
          </div>

          {/* Brand colors */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="primaryColor">Primary color</Label>
              <div className="flex items-center gap-2 border border-input rounded-lg p-2">
                <input
                  id="primaryColor"
                  type="color"
                  value={form.primaryColor}
                  onChange={set("primaryColor")}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-sm text-muted-foreground font-mono">
                  {form.primaryColor}
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="accentColor">Accent color</Label>
              <div className="flex items-center gap-2 border border-input rounded-lg p-2">
                <input
                  id="accentColor"
                  type="color"
                  value={form.accentColor}
                  onChange={set("accentColor")}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-sm text-muted-foreground font-mono">
                  {form.accentColor}
                </span>
              </div>
            </div>
          </div>

          {/* Social links */}
          <div>
            <p className="text-sm font-medium text-foreground mb-2.5">
              Social links
            </p>
            <div className="space-y-2">
              {[
                {
                  key: "twitter" as const,
                  label: "Twitter / X",
                  placeholder: "@handle",
                },
                {
                  key: "instagram" as const,
                  label: "Instagram",
                  placeholder: "@handle",
                },
                {
                  key: "youtube" as const,
                  label: "YouTube",
                  placeholder: "Channel URL",
                },
                {
                  key: "tiktok" as const,
                  label: "TikTok",
                  placeholder: "@handle",
                },
                {
                  key: "website" as const,
                  label: "Website",
                  placeholder: "https://yoursite.com",
                },
              ].map(({ key, label, placeholder }) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-20 flex-shrink-0">
                    {label}
                  </span>
                  <Input
                    value={form[key]}
                    onChange={set(key)}
                    placeholder={placeholder}
                    className="h-8 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={isPending}
              data-ocid="profile-save"
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {existing ? "Save changes" : "Create store"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Referral Links Card ───────────────────────────────────────────────────────

function ReferralLinksCard() {
  const { data: referralStats, isLoading: statsLoading } = useReferralStats();
  const { mutate: generateLink, isPending: isGenerating } =
    useGenerateReferralLink();
  const [copied, setCopied] = useState(false);

  const referralUrl = referralStats?.byLink?.[0]
    ? `${window.location.origin}/r/${referralStats.byLink[0].code}`
    : null;

  const handleCopy = () => {
    if (!referralUrl) return;
    navigator.clipboard.writeText(referralUrl).then(() => {
      setCopied(true);
      toast.success("Referral link copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleGenerate = () => {
    generateLink(undefined, {
      onSuccess: () => toast.success("Referral link generated!"),
      onError: () => toast.error("Failed to generate referral link"),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.35 }}
    >
      <Card className="border-border">
        <CardContent className="p-5">
          {/* Header */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Link2 className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground text-sm">
                Referral Links
              </h3>
              <p className="text-xs text-muted-foreground">
                Share your link and earn on every referral
              </p>
            </div>
          </div>

          {statsLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-full rounded-lg" />
              <div className="flex gap-2">
                <Skeleton className="h-16 flex-1 rounded-lg" />
                <Skeleton className="h-16 flex-1 rounded-lg" />
              </div>
            </div>
          ) : referralUrl ? (
            <>
              {/* Link display + copy */}
              <div
                className="flex items-center gap-2 mb-4"
                data-ocid="referral-link-display"
              >
                <div className="flex-1 min-w-0 flex items-center bg-muted/40 border border-border rounded-lg px-3 py-2 gap-2">
                  <Link2 className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-xs text-foreground font-mono truncate">
                    {referralUrl}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 flex-shrink-0 min-h-[44px] px-3"
                  onClick={handleCopy}
                  aria-label="Copy referral link"
                  data-ocid="referral-copy-btn"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span className="text-xs">{copied ? "Copied!" : "Copy"}</span>
                </Button>
              </div>

              {/* Stats badges */}
              <div
                className="grid grid-cols-2 gap-3"
                data-ocid="referral-stats"
              >
                <div className="bg-muted/40 rounded-xl p-3 text-center border border-border">
                  <p className="font-display font-bold text-xl text-foreground">
                    {Number(referralStats?.totalClicks ?? 0).toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Total Clicks
                  </p>
                </div>
                <div className="bg-muted/40 rounded-xl p-3 text-center border border-border">
                  <p className="font-display font-bold text-xl text-foreground">
                    {Number(
                      referralStats?.totalConversions ?? 0,
                    ).toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Conversions
                  </p>
                </div>
              </div>
            </>
          ) : (
            /* Empty state — no link yet */
            <div className="text-center py-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Generate a unique referral link to share with your audience.
              </p>
              <Button
                size="sm"
                className="gap-1.5 min-h-[44px]"
                onClick={handleGenerate}
                disabled={isGenerating}
                data-ocid="referral-generate-btn"
              >
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Link2 className="w-4 h-4" />
                )}
                {isGenerating ? "Generating…" : "Generate Referral Link"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── Dashboard Home ────────────────────────────────────────────────────────────

export default function Dashboard() {
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const { data: profile, isLoading: profileLoading } = useCreatorProfile();
  const { data: products = [] } = useProducts();
  const { data: orders = [] } = useOrders();
  const { data: analytics } = useAnalytics("days30");
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Not authenticated
  if (!isAuthenticated && !authLoading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display font-bold text-3xl text-foreground mb-3">
            Your creator store awaits
          </h2>
          <p className="text-muted-foreground mb-8 max-w-sm text-base leading-relaxed">
            Sell digital products, courses, and bookings. Sign in to manage your
            store.
          </p>
          <Button
            onClick={login}
            size="lg"
            className="gap-2 font-semibold px-8 h-12 text-base"
            data-ocid="dashboard-login"
          >
            Sign in with Internet Identity
            <ArrowRight className="w-5 h-5" />
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            Secure, passwordless login on the Internet Computer
          </p>
        </motion.div>
      </div>
    );
  }

  // Loading profile
  if (authLoading || profileLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-4">
          <Skeleton className="h-10 w-48 rounded-lg" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Onboarding: no profile yet
  if (!profile) {
    return (
      <DashboardLayout>
        <ProfileEditModal open={true} onClose={() => {}} existing={null} />
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Welcome! Let's set up your store
          </h2>
          <p className="text-muted-foreground max-w-xs">
            Fill in your details to get your storefront live in seconds.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    {
      label: "Total Revenue",
      value: analytics
        ? `$${(Number(analytics.totalRevenue) / 100).toFixed(2)}`
        : "$0.00",
      icon: DollarSign,
      sub: "Last 30 days",
    },
    {
      label: "Products",
      value: products.length.toString(),
      icon: ShoppingBag,
      sub: `${products.filter((p) => p.published).length} published`,
    },
    {
      label: "Orders",
      value: orders.length.toString(),
      icon: TrendingUp,
      sub: "All time",
    },
    {
      label: "Total Views",
      value: analytics ? Number(analytics.totalViews).toLocaleString() : "0",
      icon: Eye,
      sub: "Last 30 days",
    },
  ];

  return (
    <DashboardLayout>
      {/* Welcome */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Welcome back, {profile.displayName}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's an overview of your store performance.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs flex-shrink-0 hidden md:flex"
          onClick={() => setProfileModalOpen(true)}
          data-ocid="dashboard-edit-profile"
        >
          Edit profile
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35 }}
            >
              <Card className="border-border">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-muted-foreground font-medium">
                      {stat.label}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <p className="font-display font-bold text-2xl text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {stat.sub}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Recent Products */}
        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">
                Recent products
              </h3>
              <Link to="/dashboard/products">
                <Button variant="ghost" size="sm" className="gap-1 text-xs">
                  View all <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>
            {products.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-muted-foreground mb-3">
                  No products yet.
                </p>
                <Link to="/dashboard/products">
                  <Button
                    size="sm"
                    className="gap-1.5"
                    data-ocid="dashboard-add-product"
                  >
                    <Plus className="w-4 h-4" />
                    Add product
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-1">
                {products.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <span className="text-sm text-foreground font-medium truncate flex-1 min-w-0">
                      {p.title}
                    </span>
                    <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                      {!p.published && (
                        <span className="text-xs text-muted-foreground">
                          Draft
                        </span>
                      )}
                      <span className="text-sm font-semibold text-foreground">
                        ${(Number(p.price) / 100).toFixed(0)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Storefront link */}
        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">
                Your storefront
              </h3>
              {profile.slug && (
                <Link to="/creator/$slug" params={{ slug: profile.slug }}>
                  <Button variant="ghost" size="sm" className="gap-1 text-xs">
                    Preview <ExternalLink className="w-3 h-3" />
                  </Button>
                </Link>
              )}
            </div>
            <div className="bg-muted/40 rounded-xl p-4 text-center mb-3">
              <Avatar className="w-12 h-12 mx-auto mb-2">
                <AvatarImage
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {profile.displayName[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <p className="font-display font-semibold text-foreground text-sm">
                {profile.displayName}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                ovel.io/{profile.slug}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-1.5 text-xs"
              onClick={() => setProfileModalOpen(true)}
              data-ocid="dashboard-profile-edit-card"
            >
              Edit profile
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Referral Links */}
      <div className="mb-8">
        <ReferralLinksCard />
      </div>

      {/* Shortcuts */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: "Manage Products",
            href: "/dashboard/products",
            icon: ShoppingBag,
          },
          { label: "View Analytics", href: "/dashboard/analytics", icon: Eye },
          { label: "See Orders", href: "/dashboard/orders", icon: TrendingUp },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.07 }}
            >
              <Link to={item.href as "/dashboard"}>
                <Card className="border-border hover:border-primary/40 hover:bg-muted/30 transition-smooth cursor-pointer group">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {item.label}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Profile edit modal */}
      <ProfileEditModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        existing={profile}
      />
    </DashboardLayout>
  );
}
