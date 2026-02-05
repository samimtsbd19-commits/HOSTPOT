import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { MainDashboard } from "./components/MainDashboard";
import { SessionSettings } from "./components/SessionSettings";
import { UserList } from "./components/UserList";
import { GenerateUser } from "./components/GenerateUser";
import { HotspotActive } from "./components/HotspotActive";
import { Packages } from "./components/Packages";
import { PortalPage } from "./components/PortalPage";
import { CaptivePortal } from "./components/CaptivePortal";
import { Analytics } from "./components/Analytics";
import { RouterManagement } from "./components/RouterManagement";
import { FileManagement } from "./components/FileManagement";
import { TemplateEditor } from "./components/TemplateEditor";
import { Settings } from "./components/Settings";
import { PaymentIntegration } from "./components/PaymentIntegration";
import { IntegrationsDashboard } from "./components/IntegrationsDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      // Main Dashboard
      { index: true, Component: MainDashboard },

      // Routers Section (Nested Menu)
      {
        path: "routers",
        children: [
          { index: true, Component: RouterManagement },
          { path: "management", Component: RouterManagement },
          { path: "session-settings", Component: SessionSettings },
        ],
      },

      // Hotspot Section (Nested Menu)
      {
        path: "hotspot",
        children: [
          { index: true, Component: HotspotActive },
          { path: "active", Component: HotspotActive },
          { path: "users", Component: UserList },
          { path: "packages", Component: Packages },
        ],
      },

      // Users Section
      {
        path: "users",
        children: [
          { index: true, Component: UserList },
          { path: "list", Component: UserList },
          { path: "generate", Component: GenerateUser },
        ],
      },

      // Payment & Vouchers Section
      {
        path: "payment",
        children: [
          { index: true, Component: PaymentIntegration },
          { path: "integration", Component: PaymentIntegration },
        ],
      },

      // Files & Template Editor
      { path: "files", Component: FileManagement },
      { path: "template-editor", Component: TemplateEditor },

      // Analytics
      { path: "analytics", Component: Analytics },

      // Settings
      { path: "settings", Component: Settings },

      // Portal
      { path: "portal", Component: PortalPage },

      // Integrations
      { path: "integrations", Component: IntegrationsDashboard },

      // Legacy routes (for backward compatibility)
      { path: "session-settings", Component: SessionSettings },
      { path: "generate-user", Component: GenerateUser },
      { path: "hotspot-active", Component: HotspotActive },
    ],
  },
  {
    path: "/login",
    Component: CaptivePortal,
  },
  {
    path: "/captive-portal",
    Component: CaptivePortal,
  },
]);