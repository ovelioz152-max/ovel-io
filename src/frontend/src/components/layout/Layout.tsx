import { cn } from "@/lib/utils";
import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  /** Remove max-width constraint for full-bleed sections */
  fullWidth?: boolean;
}

export function Layout({
  children,
  className,
  fullWidth = false,
}: LayoutProps) {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "ovel.io",
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main
        className={cn(
          "flex-1",
          !fullWidth && "max-w-6xl mx-auto w-full px-4 py-8",
          className,
        )}
      >
        {children}
      </main>

      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-primary/15 flex items-center justify-center">
              <span className="text-primary font-display font-bold text-xs">
                o
              </span>
            </div>
            <span className="font-medium text-foreground">ovel.io</span>
          </div>
          <p>
            © {year}. Built with love using{" "}
            <a
              href={utmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
