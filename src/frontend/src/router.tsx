import { Layout } from "@/components/layout/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// ── Lazy Page Imports ─────────────────────────────────────────────────────────

const HomePage = lazy(() => import("@/pages/Home"));
const CreatorStorefrontPage = lazy(() => import("@/pages/CreatorStorefront"));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetail"));
const CheckoutPage = lazy(() => import("@/pages/Checkout"));
const CollectionDetailPage = lazy(() => import("@/pages/CollectionDetail"));
const DashboardPage = lazy(() => import("@/pages/dashboard/Dashboard"));
const DashboardProductsPage = lazy(() => import("@/pages/dashboard/Products"));
const DashboardCollectionsPage = lazy(
  () => import("@/pages/dashboard/Collections"),
);
const DashboardOrdersPage = lazy(() => import("@/pages/dashboard/Orders"));
const DashboardAnalyticsPage = lazy(
  () => import("@/pages/dashboard/Analytics"),
);

// ── Loading Fallback ──────────────────────────────────────────────────────────

function PageSkeleton() {
  return (
    <div className="space-y-4 py-6">
      <Skeleton className="h-48 w-full rounded-xl" />
      <Skeleton className="h-6 w-2/3 rounded" />
      <Skeleton className="h-4 w-1/2 rounded" />
    </div>
  );
}

// ── Routes ────────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Outlet />
    </Suspense>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: () => (
    <Layout>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: HomePage,
});

const creatorRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/creator/$slug",
  component: CreatorStorefrontPage,
});

const collectionDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/creator/$slug/collection/$collectionId",
  component: CollectionDetailPage,
});

const productRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/product/$id",
  component: ProductDetailPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/checkout/$id",
  component: CheckoutPage,
});

// Dashboard (full-width layout with sidebar)
const dashboardLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "dashboard-layout",
  component: () => (
    <Layout fullWidth>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const dashboardProductsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/dashboard/products",
  component: DashboardProductsPage,
});

const dashboardCollectionsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/dashboard/collections",
  component: DashboardCollectionsPage,
});

const dashboardOrdersRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/dashboard/orders",
  component: DashboardOrdersPage,
});

const dashboardAnalyticsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/dashboard/analytics",
  component: DashboardAnalyticsPage,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    creatorRoute,
    collectionDetailRoute,
    productRoute,
    checkoutRoute,
  ]),
  dashboardLayoutRoute.addChildren([
    dashboardRoute,
    dashboardProductsRoute,
    dashboardCollectionsRoute,
    dashboardOrdersRoute,
    dashboardAnalyticsRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
