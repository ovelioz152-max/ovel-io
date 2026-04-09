import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { LayoutDashboard, LogIn, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const { isAuthenticated, isLoading, login, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 bg-card border-b border-border shadow-xs"
      data-ocid="nav"
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          data-ocid="nav-brand"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-xs transition-smooth group-hover:scale-105">
            <span className="text-primary-foreground font-display font-bold text-sm">
              o
            </span>
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            ovel<span className="text-primary">.io</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            data-ocid="nav-home"
          >
            Explore
          </Link>
          {isAuthenticated && (
            <Link
              to="/dashboard"
              className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              data-ocid="nav-dashboard"
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Auth CTA */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" data-ocid="nav-dashboard-btn">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  My Store
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="gap-2"
                data-ocid="nav-logout"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </Button>
            </>
          ) : (
            <Button
              onClick={login}
              disabled={isLoading}
              size="sm"
              className="gap-2 font-semibold"
              data-ocid="nav-login"
            >
              <LogIn className="w-4 h-4" />
              {isLoading ? "Connecting…" : "Start selling"}
            </Button>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          data-ocid="nav-mobile-toggle"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden border-t border-border bg-card overflow-hidden transition-all duration-200",
          mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav
          className="px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          <Link
            to="/"
            className="px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            onClick={() => setMobileOpen(false)}
          >
            Explore
          </Link>
          {isAuthenticated && (
            <Link
              to="/dashboard"
              className="px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </Link>
          )}
          <div className="pt-2 border-t border-border mt-1">
            {isAuthenticated ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full gap-2"
                data-ocid="nav-mobile-logout"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </Button>
            ) : (
              <Button
                onClick={() => {
                  login();
                  setMobileOpen(false);
                }}
                disabled={isLoading}
                size="sm"
                className="w-full gap-2 font-semibold"
                data-ocid="nav-mobile-login"
              >
                <LogIn className="w-4 h-4" />
                {isLoading ? "Connecting…" : "Start selling"}
              </Button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
