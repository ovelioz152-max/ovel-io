import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { useCreatorProfile } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BarChart2,
  ClipboardList,
  ExternalLink,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingBag,
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/dashboard/products", icon: ShoppingBag },
  { label: "Collections", href: "/dashboard/collections", icon: FolderOpen },
  { label: "Orders", href: "/dashboard/orders", icon: ClipboardList },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const { logout } = useAuth();
  const { data: profile } = useCreatorProfile();

  const initials = profile?.displayName
    ? profile.displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "??";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-56 flex-shrink-0">
          <nav
            className="bg-card rounded-xl border border-border p-2 space-y-0.5 sticky top-24 flex flex-col"
            aria-label="Dashboard navigation"
          >
            {/* Profile chip */}
            <div className="flex items-center gap-2.5 px-3 py-2.5 mb-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2.5 w-full text-left hover:opacity-80 transition-smooth"
                    aria-label="Account menu"
                    data-ocid="dashboard-profile-menu"
                  >
                    <Avatar className="w-7 h-7 flex-shrink-0">
                      <AvatarImage
                        src={profile?.avatarUrl}
                        alt={profile?.displayName}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold text-foreground truncate min-w-0 flex-1">
                      {profile?.displayName ?? "Your Store"}
                    </span>
                    <Settings className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {profile?.slug && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/creator/$slug"
                        params={{ slug: profile.slug }}
                        target="_blank"
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View storefront
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="text-destructive focus:text-destructive cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 mr-2" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="border-b border-border mb-1" />

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href as "/dashboard"}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                  data-ocid={`dashboard-nav-${item.label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Nav + Header */}
        <div className="md:hidden w-full">
          {/* Mobile profile row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={profile?.avatarUrl}
                  alt={profile?.displayName}
                />
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold text-foreground">
                {profile?.displayName ?? "Your Store"}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-muted-foreground gap-1.5 text-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </Button>
          </div>

          {/* Mobile tabs */}
          <div className="flex gap-1 bg-card rounded-xl border border-border p-1 w-full overflow-x-auto mb-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href as "/dashboard"}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-smooth flex-1 justify-center",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Content for mobile */}
          <main>{children}</main>
        </div>

        {/* Content for desktop */}
        <main className="hidden md:block flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
