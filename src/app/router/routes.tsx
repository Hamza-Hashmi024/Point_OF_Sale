import { createRootRoute, createRoute, Navigate } from "@tanstack/react-router";
import { AppLayout } from "../../shared/components/layout/AppLayout";
import { POSPage } from "../../features/pos/components/POSPage";
import { ProductsPage } from "../../features/products/components/ProductsPage";
import { ReportsPage } from "../../features/reports/components/ReportsPage";
import { SalesPage } from "../../features/sales/components/SalesPage";
import { SettingsPage } from "../../features/settings/components/SettingsPage";
import { SyncPage } from "../../features/sync/components/SyncPage";

const rootRoute = createRootRoute({
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/pos" />,
});

const posRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pos",
  component: POSPage,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: ProductsPage,
});

const salesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sales",
  component: SalesPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: ReportsPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsPage,
});

const syncRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sync",
  component: SyncPage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  posRoute,
  productsRoute,
  salesRoute,
  reportsRoute,
  settingsRoute,
  syncRoute,
]);
